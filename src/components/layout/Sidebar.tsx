import React from 'react';
import { LayoutDashboard, FileText, Activity, Settings as SettingsIcon, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

interface SidebarProps {
    activeTab: string;
    setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
    const navItems = [
        { id: 'dashboard', icon: LayoutDashboard, label: 'Executive Overview' },
        { id: 'sops', icon: FileText, label: 'SOP Intelligence' },
        { id: 'workflows', icon: Activity, label: 'Stream Monitor' },
        { id: 'settings', icon: SettingsIcon, label: 'System Config' }
    ];

    return (
        <aside className="w-68 glass-panel border-r border-slate-800/50 flex flex-col z-20 relative overflow-hidden">
            {/* Decorative side glow */}
            <div className="absolute -left-20 top-20 w-40 h-80 bg-primary-600/10 blur-[100px] pointer-events-none"></div>

            <div className="p-8">
                <div className="flex items-center gap-3 group cursor-pointer">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center glow-primary transform group-hover:rotate-12 transition-transform duration-500 shadow-[0_0_15px_rgba(14,165,233,0.3)]">
                        <Zap className="text-white" size={26} fill="white" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xl font-bold font-outfit text-white tracking-tight leading-none uppercase">AetherOps</span>
                        <span className="text-[10px] font-extrabold text-primary-500 tracking-[0.2em] uppercase mt-1">Autonomous Intelligence</span>
                    </div>
                </div>
            </div>

            <nav className="flex-1 px-4 py-8 space-y-1.5">
                {navItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={`w-full flex items-center gap-3 px-5 py-3.5 rounded-2xl transition-all duration-300 group ${activeTab === item.id
                            ? 'bg-primary-600/15 text-primary-400 border border-primary-500/30 shadow-[0_0_20px_rgba(14,165,233,0.1)]'
                            : 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-200 border border-transparent'
                            }`}
                    >
                        <item.icon size={20} className={`transition-colors ${activeTab === item.id ? 'text-primary-400' : 'text-slate-500 group-hover:text-slate-300'}`} />
                        <span className="font-semibold text-sm">{item.label}</span>
                        {activeTab === item.id && (
                            <motion.div layoutId="activeNav" className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-500 shadow-[0_0_8px_rgba(14,165,233,0.8)]" />
                        )}
                    </button>
                ))}
            </nav>

            <div className="p-6">
                <div className="p-5 bg-gradient-to-b from-slate-900/50 to-slate-950/50 border border-slate-800/50 rounded-[2rem] relative overflow-hidden group">
                    <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-primary-600/10 blur-2xl group-hover:bg-primary-600/20 transition-colors"></div>
                    <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                        <div className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse"></div>
                        Aether Core
                    </h4>
                    <p className="text-[11px] text-slate-400 leading-relaxed font-medium">
                        Scanning 4 active neural workflow threads across organization.
                    </p>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
