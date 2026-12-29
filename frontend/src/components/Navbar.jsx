import { FileText, Sparkles } from "lucide-react";

function Navbar() {
    return (
        <nav className="h-14 shrink-0 border-b border-slate-700/70
                        bg-slate-950/75 text-slate-100 px-3 sm:h-16 sm:px-6 backdrop-blur-md
                        flex items-center justify-between gap-2">

            <div className="flex items-center gap-3">

                <div className="bg-cyan-500/15 ring-1 ring-cyan-300/20 p-2 rounded-lg">
                    <FileText className="text-white" size={22} />
                </div>

                <h1 className="text-lg font-bold tracking-tight text-slate-100 sm:text-xl">
                    DocGenius
                </h1>

            </div>

            <div className="flex shrink-0 items-center gap-1 text-[10px] text-slate-300 sm:gap-2 sm:text-sm">
                <Sparkles size={14} className="shrink-0 text-cyan-300 sm:h-4 sm:w-4" />
                <span>Built with <span className="text-rose-400">{"\u2764\uFE0F"}</span> by Adarsh</span>

            </div>

        </nav>
    );
}

export default Navbar;
