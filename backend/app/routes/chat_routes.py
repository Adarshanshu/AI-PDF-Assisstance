from fastapi import APIRouter, HTTPException

from pydantic import BaseModel

from app.services.rag_service import generate_answer

from app.routes.document_routes import load_documents


router = APIRouter(
    prefix="/api",
    tags=["Chat"]
)


# Request body validation

class ChatRequest(BaseModel):

    question: str

    document_id: str


# Chat endpoint

@router.post("/chat")
def chat_with_pdf(request: ChatRequest):

    question = request.question.strip()

    if not question:

        raise HTTPException(
            status_code=400,
            detail="Question cannot be empty."
        )

    if len(question) > 4000:

        raise HTTPException(
            status_code=400,
            detail="Question is too long."
        )

    # Verify that document exists

    documents = load_documents()

    document_exists = any(

        doc["document_id"] == request.document_id

        for doc in documents

    )

    if not document_exists:

        raise HTTPException(
            status_code=404,
            detail="Document not found."
        )

    try:

        # Generate RAG answer

        result = generate_answer(

            question,

            request.document_id

        )

        return {

            "answer": result["answer"],

            "sources": result["sources"]

        }

    except Exception as error:

        raise HTTPException(
            status_code=500,
            detail="Failed to generate answer."
        ) from error