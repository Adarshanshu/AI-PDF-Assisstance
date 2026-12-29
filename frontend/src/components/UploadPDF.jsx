import { useRef, useState } from "react";
import { Upload, FileText, LoaderCircle } from "lucide-react";
import API from "../services/api";

function UploadPDF({ onUploadSuccess }) {

    const fileInputRef = useRef(null);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const handleFileChange = async (event) => {

        const file = event.target.files[0];

        if (!file) return;

        if (file.type !== "application/pdf") {
            setError("Please select a PDF file.");
            event.target.value = "";
            return;
        }

        setLoading(true);
        setError("");

        try {

            const formData = new FormData();

            formData.append("file", file);

            const response = await API.post(
                "/api/documents/upload",
                formData
            );

            onUploadSuccess(response.data);

        } catch (error) {

            setError(
                error.response?.data?.detail ||
                "Something went wrong while uploading."
            );

        } finally {

            setLoading(false);

            event.target.value = "";

        }
    };

    return (

        <div className="shrink-0 p-3 md:p-4">

            <input
                type="file"
                accept=".pdf,application/pdf"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
            />

            <button
                onClick={() => fileInputRef.current.click()}
                disabled={loading}
                className="w-full flex items-center justify-center
                           gap-2 bg-cyan-600 text-white py-3
                           rounded-xl hover:bg-cyan-500
                           disabled:opacity-50"
            >

                {loading ? (
                    <>
                        <LoaderCircle className="animate-spin" />
                        Processing PDF...
                    </>
                ) : (
                    <>
                        <Upload size={18} />
                        Upload PDF
                    </>
                )}

            </button>

            {error && (
                <p className="text-rose-300 text-sm mt-2">
                    {error}
                </p>
            )}

        </div>
    );
}

export default UploadPDF;
