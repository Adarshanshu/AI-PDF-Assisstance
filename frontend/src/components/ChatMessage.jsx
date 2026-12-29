import { Bot, User, FileText } from "lucide-react";
import ReactMarkdown from "react-markdown";

function ChatMessage({ message }) {

    const isUser = message.role === "user";

    return (

        <div className={`flex min-w-0 gap-2 mb-4 sm:gap-3 sm:mb-6 ${
            isUser ? "justify-end" : "justify-start"
        }`}>

            {!isUser && (

                <div className="h-9 w-9 rounded-full bg-cyan-500/80
                                flex items-center justify-center
                                shrink-0">

                    <Bot size={20} className="text-white" />

                </div>

            )}

            <div className={`min-w-0 max-w-[88%] overflow-hidden rounded-2xl p-3 sm:max-w-[80%] sm:p-4 ${
                isUser
                ? "bg-cyan-600/90 text-white shadow-lg shadow-cyan-950/20"
                : "bg-slate-900/85 border border-slate-700/70 text-slate-100 shadow-lg shadow-black/10"
            }`}>

                <div className="text-xs font-semibold mb-2 opacity-70">

                    {isUser ? "You" : "AI Assistant"}

                </div>

                <div className="text-sm leading-7
                                [&_p]:mb-2 [&_ul]:list-disc
                                [&_ul]:ml-5 [&_ol]:list-decimal
                                [&_ol]:ml-5 [&_pre]:overflow-x-auto
                                [&_p]:text-inherit [&_li]:text-inherit
                                [&_a]:text-cyan-300 [&_a]:underline
                                [&_code]:bg-slate-800 [&_code]:text-cyan-100
                                [&_code]:px-1 [&_pre]:bg-slate-950
                                [&_pre]:p-3 [&_pre]:rounded-lg">

                    {isUser ? (
                        message.content
                    ) : (
                        <ReactMarkdown>
                            {message.content}
                        </ReactMarkdown>
                    )}

                </div>

                {!isUser && message.sources?.length > 0 && (

                    <div className="border-t border-slate-700 mt-3 pt-3">

                        <p className="text-xs font-semibold mb-2
                                      text-slate-400">
                            Sources
                        </p>

                        <div className="flex flex-wrap gap-2">

                            {message.sources.map((source, index) => (

                                <span
                                    key={index}
                                    className="flex items-center gap-1
                                               text-xs bg-cyan-400/10
                                               text-cyan-100 px-2 py-1
                                               rounded-md"
                                >

                                    <FileText size={12} />

                                    Page {source.page}

                                </span>

                            ))}

                        </div>

                    </div>

                )}

            </div>

            {isUser && (

                <div className="h-9 w-9 rounded-full bg-slate-700
                                flex items-center justify-center
                                shrink-0">

                    <User size={20} className="text-slate-200" />

                </div>

            )}

        </div>
    );
}

export default ChatMessage;
