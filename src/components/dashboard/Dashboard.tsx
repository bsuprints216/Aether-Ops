import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, AlertCircle, Zap, ChevronRight, CheckCircle2 } from 'lucide-react';
import { Stat, Bottleneck, Suggestion } from '../../types';

interface DashboardProps {
    stats: Stat[];
    bottlenecks: Bottleneck[];
    suggestions: Suggestion[];
}

const Dashboard: React.FC<DashboardProps> = ({ stats, bottlenecks, suggestions }) => {
    return (
        <motion.div
            key="dashboard"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="space-y-10"
        >
            {/* Hero section */}
            <div className="flex flex-col gap-2">
                <h1 className="text-4xl font-bold text-white font-outfit tracking-tight">Aether Intelligence Dashboard</h1>
                <p className="text-slate-400 font-medium">Neural synthesis of organizational operational matrix.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1, duration: 0.5 }}
                        whileHover={{ y: -5, transition: { duration: 0.2 } }}
                        className="glass-card p-7 rounded-[2rem] relative overflow-hidden group border border-white/5 hover:border-primary-500/30 transition-all duration-500"
                    >
                        <div className="absolute top-0 right-0 w-24 h-24 bg-primary-600/5 blur-3xl -mr-10 -mt-10 group-hover:bg-primary-600/10 transition-colors"></div>
                        <div className="flex justify-between items-start mb-4 relative z-10">
                            <span className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.15em]">{stat.label}</span>
                            <div className={`flex items-center gap-1 font-bold text-[10px] px-2.5 py-1 rounded-full border ${stat.type === 'positive' ? 'bg-emerald-500/5 text-emerald-400 border-emerald-500/20' :
                                stat.type === 'negative' ? 'bg-rose-500/5 text-rose-400 border-rose-500/20' :
                                    'bg-slate-500/5 text-slate-400 border-slate-500/20'
                                }`}>
                                {stat.type === 'positive' ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                                {stat.change}
                            </div>
                        </div>
                        <div className="text-4xl font-bold text-white font-outfit relative z-10 tabular-nums tracking-tighter">{stat.value}</div>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {/* Bottlenecks Section */}
                <div className="glass-panel p-10 rounded-[3rem] border border-white/[0.03] shadow-2xl relative overflow-hidden group hover:border-white/10 transition-all duration-700">
                    <div className="absolute -left-10 -top-10 w-40 h-40 bg-rose-600/5 blur-[80px] pointer-events-none group-hover:bg-rose-600/10 transition-colors"></div>
                    <div className="flex items-center justify-between mb-10 relative z-10">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-rose-500/10 rounded-2xl text-rose-400 ring-1 ring-rose-500/20 shadow-[0_0_15px_rgba(244,63,94,0.1)]">
                                <AlertCircle size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white font-outfit tracking-tight">Neural Bottlenecks</h3>
                                <p className="text-xs text-slate-500 font-medium mt-0.5">3 high-friction nodes requiring attention</p>
                            </div>
                        </div>
                        <button className="text-[10px] font-bold text-slate-500 hover:text-primary-400 bg-white/[0.03] px-4 py-2 rounded-xl border border-white/5 transition-all uppercase tracking-widest">Global Sync</button>
                    </div>

                    <div className="space-y-5 relative z-10">
                        {bottlenecks.map((item) => (
                            <motion.div
                                key={item.id}
                                whileHover={{ x: 5 }}
                                className="flex items-center justify-between p-6 bg-slate-900/30 rounded-[1.5rem] border border-white/[0.02] hover:border-white/10 hover:bg-slate-900/50 transition-all cursor-pointer group shadow-lg"
                            >
                                <div className="flex items-center gap-5">
                                    <div className={`w-2 h-2 rounded-full ${item.impact === 'High' ? 'bg-rose-500 animate-pulse' : 'bg-amber-500'
                                        }`}></div>
                                    <div>
                                        <div className="text-[15px] font-bold text-white group-hover:text-primary-400 transition-colors uppercase tracking-tight">{item.title}</div>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest leading-none">{item.department}</span>
                                            <span className="w-1 h-1 bg-slate-800 rounded-full"></span>
                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Impact: {item.impact}</span>
                                        </div>
                                    </div>
                                </div>
                                <ChevronRight size={18} className="text-slate-700 group-hover:text-white transition-all transform group-hover:translate-x-1" />
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Automation Panel */}
                <div className="glass-panel p-10 rounded-[3rem] border border-white/[0.03] shadow-2xl relative overflow-hidden group hover:border-white/10 transition-all duration-700">
                    <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-primary-600/5 blur-[80px] pointer-events-none group-hover:bg-primary-600/10 transition-colors"></div>
                    <div className="flex items-center justify-between mb-10 relative z-10">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-primary-600/10 rounded-2xl text-primary-400 ring-1 ring-primary-500/20 shadow-[0_0_15px_rgba(14,165,233,0.1)]">
                                <Zap size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white font-outfit tracking-tight">Efficiency Augmentations</h3>
                                <p className="text-xs text-slate-500 font-medium mt-0.5">High-probability autonomous upgrades</p>
                            </div>
                        </div>
                        <div className="flex -space-x-2">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="w-8 h-8 rounded-full border-2 border-[#020617] bg-slate-800 flex items-center justify-center shadow-lg group-hover:translate-y-[-2px] transition-transform">
                                    <Zap size={12} className="text-primary-500" />
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-5 relative z-10">
                        {suggestions.map((item) => (
                            <motion.div
                                key={item.id}
                                whileHover={{ scale: 1.01 }}
                                className="group flex items-start gap-6 p-6 bg-gradient-to-r from-primary-600/[0.03] to-transparent hover:from-primary-600/[0.08] rounded-[1.5rem] border border-primary-500/5 hover:border-primary-500/20 transition-all cursor-pointer relative overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-gradient-to-tr from-primary-500/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                <div className="mt-1 p-3.5 bg-primary-600/10 rounded-xl text-primary-400 group-hover:bg-primary-600 group-hover:text-white transition-all duration-500 shadow-md">
                                    <CheckCircle2 size={22} />
                                </div>
                                <div className="flex-1 relative z-10">
                                    <div className="flex justify-between items-start mb-2">
                                        <div className="text-[15px] font-bold text-white leading-none pt-1 uppercase tracking-tight">{item.title}</div>
                                        <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-primary-500 bg-primary-500/10 px-2.5 py-1 rounded-full border border-primary-500/20">Verified Path</span>
                                    </div>
                                    <div className="text-sm text-slate-500 mb-3 font-medium uppercase tracking-tight text-[11px]">Deploying: <span className="text-slate-300 font-bold">{item.tool}</span></div>
                                    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-500/5 rounded-xl border border-emerald-500/10 group-hover:border-emerald-500/30 transition-colors">
                                        <TrendingDown size={14} className="text-emerald-500" />
                                        <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-tighter">Savings Potential: {item.saving}</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default Dashboard;
