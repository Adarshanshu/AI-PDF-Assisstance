import json

import logging

import uuid

from pathlib import Path

from fastapi import (
    APIRouter,
    UploadFile,
    File,
    HTTPException
)

from app.config import UPLOAD_DIR

from app.services.pdf_service import extract_pdf

from app.services.embedding_service import (
    split_documents,
    store_embeddings,
    delete_embeddings
)


router = APIRouter(
    prefix="/api/documents",
    tags=["Documents"]
)

logger = logging.getLogger(__name__)


# JSON file for document information

REGISTRY_FILE = UPLOAD_DIR / "documents.json"


def load_documents():

    if not REGISTRY_FILE.exists():

        return []

    with open(REGISTRY_FILE, "r", encoding="utf-8") as file:

        return json.load(file)


def save_documents(documents):

    with open(REGISTRY_FILE, "w", encoding="utf-8") as file:

        json.dump(documents, file, indent=4)


# Upload PDF endpoint

@router.post("/upload")
async def upload_pdf(file: UploadFile = File(...)):

    if not file.filename.lower().endswith(".pdf"):

        raise HTTPException(
            status_code=400,
            detail="Only PDF files are allowed."
        )

    document_id = str(uuid.uuid4())

    file_path = UPLOAD_DIR / f"{document_id}.pdf"

    try:

        # Save uploaded PDF

        content = await file.read()

        if len(content) > 20 * 1024 * 1024:

            raise HTTPException(
                status_code=413,
                detail="PDF size cannot exceed 20 MB."
            )

        if not content.startswith(b"%PDF-"):

            raise HTTPException(
                status_code=400,
                detail="Invalid PDF file."
            )

        file_path.write_bytes(content)

        # Extract PDF text

        documents = extract_pdf(file_path)

        if not documents or not any(
            doc.page_content.strip() for doc in documents
        ):

            raise HTTPException(
                status_code=400,
                detail="No readable text found in PDF."
            )

        # Split PDF into chunks

        chunks = split_documents(documents)

        # Store embeddings in ChromaDB

        total_chunks = store_embeddings(
            chunks,
            document_id
        )

        # Document information

        document_info = {

            "document_id": document_id,

            "filename": Path(file.filename).name,

            "total_pages": len(documents),

            "total_chunks": total_chunks

        }

        # Save document information

        all_documents = load_documents()

        all_documents.append(document_info)

        save_documents(all_documents)

        return {

            "message": "PDF uploaded successfully.",

            **document_info

        }

    except HTTPException:

        file_path.unlink(missing_ok=True)

        raise

    except Exception as error:

        file_path.unlink(missing_ok=True)

        logger.exception("PDF processing failed for %s", file.filename)

        raise HTTPException(
            status_code=500,
            detail="PDF processing failed."
        ) from error


# Get uploaded documents

@router.get("")
def get_documents():

    documents = load_documents()

    return {

        "documents": documents

    }


# Delete uploaded document

@router.delete("/{document_id}")
def remove_document(document_id: str):

    documents = load_documents()

    document = next(

        (
            doc for doc in documents

            if doc["document_id"] == document_id

        ),

        None

    )

    if not document:

        raise HTTPException(
            status_code=404,
            detail="Document not found."
        )

    # Delete vectors from ChromaDB

    delete_embeddings(document_id)

    # Delete PDF file

    file_path = UPLOAD_DIR / f"{document_id}.pdf"

    file_path.unlink(missing_ok=True)

    # Remove document information

    updated_documents = [

        doc for doc in documents

        if doc["document_id"] != document_id

    ]

    save_documents(updated_documents)

    return {

        "message": "Document deleted successfully."

    }
