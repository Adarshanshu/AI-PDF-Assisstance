from langchain_google_genai import (
    GoogleGenerativeAIEmbeddings
)

from langchain_chroma import Chroma

from langchain_text_splitters import (
    RecursiveCharacterTextSplitter
)

from app.config import (
    EMBEDDING_MODEL,
    CHROMA_DIR
)


# Initialize Gemini embedding model

embeddings = GoogleGenerativeAIEmbeddings(
    model=EMBEDDING_MODEL
)


# Initialize ChromaDB

vector_store = Chroma(
    collection_name="pdf_documents",
    embedding_function=embeddings,
    persist_directory=str(CHROMA_DIR)
)


# Split document into chunks

def split_documents(documents):

    text_splitter = RecursiveCharacterTextSplitter(

        chunk_size=1000,

        chunk_overlap=200,

        separators=["\n\n", "\n", " ", ""]

    )

    chunks = text_splitter.split_documents(documents)

    return chunks


# Save document embeddings

def store_embeddings(chunks, document_id):

    for chunk in chunks:

        chunk.metadata["document_id"] = document_id

    vector_store.add_documents(chunks)

    return len(chunks)


# Retrieve relevant chunks

def retrieve_context(question, document_id):

    results = vector_store.similarity_search(

        query=question,

        k=4,

        filter={
            "document_id": document_id
        }

    )

    return results


# Delete document embeddings

def delete_embeddings(document_id):

    vector_store.delete(

        where={
            "document_id": document_id
        }

    )