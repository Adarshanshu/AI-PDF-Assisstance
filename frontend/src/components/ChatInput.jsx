import { useState } from "react";
import { Send } from "lucide-react";

function ChatInput({ onSend, disabled }) {

    const [question, setQuestion] = useState("");

    const handleSubmit = (event) => {

        event.preventDefault();

        if (!question.trim() || disabled) return;

        onSend(question.trim());

        setQuestion("");
    };

    return (

        <form
            onSubmit={handleSubmit}
            className="flex min-w-0 gap-2 p-2 sm:gap-3 sm:p-3 bg-slate-900/90 border border-slate-700
                       rounded-xl shadow-lg shadow-black/20"
        >

            <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask anything about your PDF..."
                disabled={disabled}
                className="min-w-0 flex-1 bg-transparent text-slate-100 placeholder:text-slate-500
                           outline-none text-sm disabled:opacity-50"
            />

            <button
                type="submit"
                disabled={!question.trim() || disabled}
                className="shrink-0 bg-cyan-600 text-white p-2 sm:p-3
                           rounded-lg hover:bg-cyan-500
                           disabled:opacity-50"
            >

                <Send size={18} />

            </button>

        </form>
    );
}

export default ChatInput;
