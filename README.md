# DocGenius

DocGenius is a PDF question-answering app. Upload a text-based PDF, ask questions about it, and get answers grounded in retrieved PDF passages with page references.

## Features

- Upload and manage PDF documents.
- Extract PDF text, split it into chunks, and index it in Chroma.
- Retrieve relevant chunks for each question and generate an answer with Google Gemini.
- Show source pages alongside answers.
- React and Vite frontend with a responsive dark interface.

## Project structure

```text
.
├── backend/
│   ├── app/
│   │   ├── routes/       # FastAPI document and chat endpoints
│   │   ├── services/     # PDF, embeddings, and RAG logic
│   │   ├── config.py
│   │   └── main.py
│   ├── requirements.txt
│   └── .env              # Create locally; do not commit
└── frontend/
    ├── src/
    └── package.json
```

## Requirements

- Python 3.14 (the backend is developed with Python 3.14).
- Node.js and npm compatible with the Vite version in `frontend/package-lock.json`.
- A Google Gemini API key with access to the configured models.

The backend uses `gemini-3.5-flash-lite` for answers and `models/gemini-embedding-001` for embeddings.

## Run locally

Open two PowerShell terminals from the project root.

### 1. Configure and start the backend

Create `backend/.env` with your key:

```env
GOOGLE_API_KEY=your_google_api_key
```

Then install dependencies and start FastAPI:

```powershell
cd backend
py -3.14 -m venv venv
.\venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m uvicorn app.main:app --reload
```

The API runs at `http://127.0.0.1:8000`. Swagger is at `http://127.0.0.1:8000/docs` and the health check is `http://127.0.0.1:8000/health`.

### 2. Start the frontend

In a second terminal:

```powershell
cd frontend
npm ci
npm run dev
```

Open the local Vite URL printed in the terminal, usually `http://localhost:5173`.

The frontend needs `VITE_API_URL` to point to the backend. Create `frontend/.env.local`:

```env
VITE_API_URL=http://127.0.0.1:8000
```

Restart Vite after changing environment variables.

## API endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | API welcome message |
| `GET` | `/health` | Health check |
| `GET` | `/api/documents` | List uploaded documents |
| `POST` | `/api/documents/upload` | Upload a PDF as multipart field `file` |
| `DELETE` | `/api/documents/{document_id}` | Delete a document and its vectors |
| `POST` | `/api/chat` | Ask a question about a document |

Chat request body:

```json
{
  "question": "What is the main idea?",
  "document_id": "document-id-returned-by-upload"
}
```

Uploads are limited to 20 MB. Scanned PDFs without extractable text are not OCR-processed and will be rejected if no readable text is found.

## Storage and environment variables

By default, the backend stores PDFs and `documents.json` in `backend/uploads/`, and Chroma data in `backend/chroma_db/`. For deployment, set these paths to persistent storage:

| Variable | Purpose |
| --- | --- |
| `GOOGLE_API_KEY` | Gemini API credential; keep this on the backend only |
| `UPLOAD_DIR` | Directory for PDFs and the document registry |
| `CHROMA_DIR` | Chroma persistence directory |
| `CORS_ORIGINS` | Comma-separated browser origins allowed to call the API |
| `VITE_API_URL` | Backend base URL baked into the frontend at build time |

The backend defaults `CORS_ORIGINS` to `http://localhost:5173` when it is not set.

## Deploy on Render

This repository has separate `backend` and `frontend` folders. Deploy them as two Render services from the same Git repository.

### Backend web service

Create a Render **Web Service** with:

- Root directory: `backend`
- Runtime: Python
- Python version: `3.14.10`
- Build command: `pip install -r requirements.txt`
- Start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
- Health check path: `/health`

Add these environment variables in the Render dashboard:

```text
GOOGLE_API_KEY=<your Google API key>
UPLOAD_DIR=/var/data/uploads
CHROMA_DIR=/var/data/chroma_db
CORS_ORIGINS=https://<your-frontend>.onrender.com
```

Attach a persistent disk mounted at `/var/data`. Both uploaded files and the Chroma database must live on persistent storage or they can be lost on restart or deploy. Keep this service at one instance because its current storage is local-file based.

### Frontend static site

Create a Render **Static Site** with:

- Root directory: `frontend`
- Build command: `npm ci && npm run build`
- Publish directory: `dist`
- Environment variable: `VITE_API_URL=https://<your-backend>.onrender.com`

Deploy the backend first to get its URL. Then deploy the frontend, copy its URL, set `CORS_ORIGINS` on the backend to that exact frontend origin, and redeploy the backend. `VITE_API_URL` is public frontend configuration; never put `GOOGLE_API_KEY` in a `VITE_` variable.

## Security note

The current API does not authenticate users. Anyone who can reach a public deployment can call the document endpoints, and all users share the same document registry and vector collection. Use it only with non-sensitive documents until authentication and per-user document access controls are added. CORS does not provide authentication.

## License

No license has been specified yet.
