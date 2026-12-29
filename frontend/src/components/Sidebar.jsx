import { FileText, Trash2, MessageSquare } from "lucide-react";
import UploadPDF from "./UploadPDF";

function Sidebar({
    documents,
    selectedDocument,
    onSelectDocument,
    onUploadSuccess,
    onDeleteDocument
}) {

    return (

        <aside className="flex h-auto max-h-[38dvh] min-h-0 w-full shrink-0 flex-col
                          border-b border-slate-700/60 bg-slate-950/70 text-slate-200 backdrop-blur-md
                          md:h-full md:max-h-none md:w-72 md:border-b-0 md:border-r">

            <UploadPDF onUploadSuccess={onUploadSuccess} />

            <div className="shrink-0 px-4 py-2 md:py-3">

                <h2 className="text-xs font-semibold
                               text-slate-400 uppercase tracking-widest">
                    Your Documents
                </h2>

            </div>

            <div className="flex-1 min-h-0 overflow-y-auto px-3">

                {documents.length === 0 ? (

                    <p className="text-sm text-slate-400 p-3">
                        No documents uploaded yet.
                    </p>

                ) : (

                    documents.map((doc) => (

                        <div
                            key={doc.document_id}
                            className={`flex items-center gap-2 p-3
                                rounded-lg mb-2 cursor-pointer
                                ${
                                    selectedDocument?.document_id ===
                                    doc.document_id
                                    ? "bg-cyan-400/10 text-cyan-100 ring-1 ring-cyan-300/20"
                                    : "text-slate-300 hover:bg-slate-800/70"
                                }`}
                        >

                            <button
                                onClick={() => onSelectDocument(doc)}
                                className="flex flex-1 items-center
                                           gap-2 min-w-0 text-left"
                            >

                                <FileText size={20} />

                                <span className="text-sm truncate">
                                    {doc.filename}
                                </span>

                            </button>

                            <button
                                onClick={() =>
                                    onDeleteDocument(doc.document_id)
                                }
                                className="text-slate-500 hover:text-rose-300"
                                title="Delete document"
                            >

                                <Trash2 size={16} />

                            </button>

                        </div>

                    ))

                )}

            </div>

            <div className="hidden border-t border-slate-700/60 p-4 text-sm text-slate-400 md:block">
                <MessageSquare size={16} className="inline mr-2" />
                DocGenius
            </div>

        </aside>
    );
}

export default Sidebar;
