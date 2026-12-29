import os

from fastapi import FastAPI

from fastapi.middleware.cors import CORSMiddleware

from app.routes.document_routes import router as document_router

from app.routes.chat_routes import router as chat_router


app = FastAPI(

    title="AI PDF Chatbot",

    description="RAG based PDF question answering application",

    version="1.0.0"

)

cors_origins = [
    origin.strip()
    for origin in os.getenv(
        "CORS_ORIGINS",
        "http://localhost:5173"
    ).split(",")
    if origin.strip()
]


# CORS configuration

app.add_middleware(

    CORSMiddleware,

    allow_origins=cors_origins,

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"]

)


# Register routers

app.include_router(document_router)

app.include_router(chat_router)


@app.get("/")

def home():

    return {

        "message": "AI PDF Chatbot API is running"

    }


@app.get("/health")

def health():

    return {

        "status": "healthy"

    }
