import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";

import API from "./services/api";

function App() {

    const [documents, setDocuments] = useState([]);

    const [selectedDocument, setSelectedDocument] =
        useState(null);

    const [messages, setMessages] = useState([]);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    // Load uploaded documents when application starts

    useEffect(() => {

        const loadDocuments = async () => {

            try {

                const response = await API.get("/api/documents");

                setDocuments(response.data.documents);

            } catch (err) {

                setError("Unable to load documents.");

            }

        };

        loadDocuments();

    }, []);

    // Handle successful PDF upload

    const handleUploadSuccess = (document) => {

        setDocuments((previous) => [
            document,
            ...previous
        ]);

        setSelectedDocument(document);

        setMessages([]);

        setError("");

    };

    // Select a document

    const handleSelectDocument = (document) => {

        setSelectedDocument(document);

        setMessages([]);

        setError("");

    };

    // Send question to backend

    const handleSendMessage = async (question) => {

        if (!selectedDocument || loading) return;

        const userMessage = {
            role: "user",
            content: question
        };

        setMessages((previous) => [
            ...previous,
            userMessage
        ]);

        setLoading(true);

        setError("");

        try {

            const response = await API.post(
                "/api/chat",
                {
                    question: question,
                    document_id: selectedDocument.document_id
                }
            );

            const assistantMessage = {
                role: "assistant",
                content: response.data.answer,
                sources: response.data.sources
            };

            setMessages((previous) => [
                ...previous,
                assistantMessage
            ]);

        } catch (err) {

            setError(
                err.response?.data?.detail ||
                "Unable to generate an answer."
            );

        } finally {

            setLoading(false);

        }
    };

    // Delete document

    const handleDeleteDocument = async (documentId) => {

        try {

            await API.delete(`/api/documents/${documentId}`);

            setDocuments((previous) =>
                previous.filter(
                    (doc) => doc.document_id !== documentId
                )
            );

            if (
                selectedDocument?.document_id === documentId
            ) {

                setSelectedDocument(null);

                setMessages([]);

            }

        } catch (err) {

            setError("Unable to delete document.");

        }
    };

    return (

        <div className="app-shell h-dvh min-h-0 flex flex-col overflow-hidden text-slate-100">

            <Navbar />

            <div className="flex flex-1 min-h-0 flex-col overflow-hidden md:flex-row">

                <Sidebar
                    documents={documents}
                    selectedDocument={selectedDocument}
                    onSelectDocument={handleSelectDocument}
                    onUploadSuccess={handleUploadSuccess}
                    onDeleteDocument={handleDeleteDocument}
                />

                <div className="flex flex-1 flex-col min-w-0 min-h-0">

                    {error && (

                        <div className="bg-rose-950/90 text-rose-200 border-b border-rose-800/70
                                        px-4 py-2 text-sm">

                            {error}

                        </div>

                    )}

                    <ChatWindow
                        selectedDocument={selectedDocument}
                        messages={messages}
                        onSendMessage={handleSendMessage}
                        loading={loading}
                    />

                </div>

            </div>

        </div>
    );
}

export default App;
