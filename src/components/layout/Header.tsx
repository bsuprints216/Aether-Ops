import React from 'react';
import { Search, Bell } from 'lucide-react';

const Header: React.FC = () => {
    return (
        <header className="h-24 border-b border-white/[0.03] flex items-center justify-between px-10 bg-[#020617]/40 backdrop-blur-xl z-10 transition-all duration-500">
            <div className="relative w-[450px] group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary-400 transition-all duration-300" size={18} />
                <input
                    type="text"
                    placeholder="Search intelligence: workflows, SOP gaps, or neural nodes..."
                    className="w-full bg-slate-900/40 border border-white/[0.05] rounded-2xl py-3 pl-12 pr-4 focus:outline-none focus:border-primary-500/30 focus:bg-slate-900/60 transition-all text-sm text-slate-200 placeholder:text-slate-600"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-1 bg-slate-800/50 rounded-md border border-white/5 text-[10px] text-slate-500 font-bold tracking-tighter">
                    ⌘ K
                </div>
            </div>

            <div className="flex items-center gap-6">
                <button className="p-2 text-slate-400 hover:text-white transition-colors relative group">
                    <Bell size={20} className="group-hover:scale-110 transition-transform" />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-primary-500 rounded-full border-2 border-[#020617] animate-pulse"></span>
                </button>
                <div className="flex items-center gap-3 p-1.5 pr-4 rounded-full bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-colors cursor-pointer group">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary-600 to-primary-400 flex items-center justify-center shadow-lg shadow-primary-900/20 group-hover:shadow-primary-600/30 transition-shadow">
                        <span className="text-xs font-bold text-white uppercase">AI</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-bold text-slate-300">Aether Architect</span>
                        <span className="text-[9px] font-bold text-primary-500 uppercase tracking-tighter leading-none">System Level Access</span>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
