import { useEffect, useRef } from "react";

import {
    FileText,
    MessageCircle,
    LoaderCircle
} from "lucide-react";

import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";

function ChatWindow({
    selectedDocument,
    messages,
    onSendMessage,
    loading
}) {

    const bottomRef = useRef(null);

    useEffect(() => {

        bottomRef.current?.scrollIntoView({
            behavior: "smooth"
        });

    }, [messages, loading]);

    if (!selectedDocument) {

        return (

            <div className="flex-1 min-h-0 flex items-center
                            justify-center bg-slate-950/20 text-slate-100">

                <div className="text-center max-w-md">

                    <div className="bg-cyan-400/10 ring-1 ring-cyan-300/20 p-5 rounded-2xl
                                    inline-block mb-5">

                        <FileText size={40}
                                  className="text-cyan-300" />

                    </div>

                    <h2 className="text-2xl font-bold
                                   text-slate-100">
                        Your DocGenius Assistant
                    </h2>

                    <p className="text-slate-300 mt-3 text-sm">

                        Upload a PDF document and start asking
                        questions about its content.

                    </p>

                </div>

            </div>
        );
    }

    return (

        <div className="flex-1 min-w-0 min-h-0 flex flex-col
                        bg-slate-950/15 text-slate-100">

            {/* Document header */}

            <div className="shrink-0 bg-slate-950/65 border-b border-slate-700/60 p-3 backdrop-blur-md sm:p-4">

                <div className="flex items-center gap-3">

                    <FileText className="text-cyan-300" />

                    <div>

                        <h2 className="font-semibold text-slate-100">

                            {selectedDocument.filename}

                        </h2>

                        <p className="text-xs text-slate-400">

                            {selectedDocument.total_pages} pages

                        </p>

                    </div>

                </div>

            </div>

            {/* Messages */}

            <div className="flex-1 min-h-0 overflow-y-auto p-3 sm:p-6">

                {messages.length === 0 ? (

                    <div className="text-center mt-20">

                        <MessageCircle
                            size={36}
                            className="mx-auto text-cyan-300"
                        />

                        <h3 className="font-semibold mt-4 text-slate-100">
                            Ask your first question
                        </h3>

                        <p className="text-sm text-slate-300 mt-2">
                            I'll answer using your uploaded PDF.
                        </p>

                    </div>

                ) : (

                    messages.map((message, index) => (

                        <ChatMessage
                            key={index}
                            message={message}
                        />

                    ))

                )}

                {loading && (

                    <div className="flex gap-3 items-center
                                    text-slate-300 text-sm">

                        <LoaderCircle
                            size={20}
                            className="animate-spin text-cyan-300"
                        />

                        🔍 Exploring your PDF...

                    </div>

                )}

                <div ref={bottomRef} />

            </div>

            {/* Input */}

            <div className="shrink-0 p-3 border-t border-slate-700/60 bg-slate-950/65 backdrop-blur-md sm:p-4">

                <ChatInput
                    onSend={onSendMessage}
                    disabled={loading}
                />

                <p className="text-center text-xs
                              text-slate-400 mt-2">

                    Answers are generated using your PDF context.

                </p>

            </div>

        </div>
    );
}

export default ChatWindow;
