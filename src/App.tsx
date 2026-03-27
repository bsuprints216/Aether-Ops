import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Notification } from './types';
import { stats, bottlenecks, suggestions, findings } from './data/mockData';

// Layout Components
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import NotificationToast from './components/layout/NotificationToast';

// Feature Components
import Dashboard from './components/dashboard/Dashboard';
import SOPAnalysis from './components/SOPAnalysis';
import WorkflowMonitor from './components/WorkflowMonitor';
import Settings from './components/Settings';

function App() {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [notifications, setNotifications] = useState<Notification[]>([]);

    // Simulation of real-time AI findings
    useEffect(() => {
        const interval = setInterval(() => {
            if (Math.random() > 0.7) {
                const id = Date.now();
                setNotifications(prev => [...prev, {
                    id,
                    text: findings[Math.floor(Math.random() * findings.length)],
                    type: Math.random() > 0.5 ? 'alert' : 'info'
                }]);
                setTimeout(() => {
                    setNotifications(prev => prev.filter(n => n.id !== id));
                }, 5000);
            }
        }, 10000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex h-screen bg-[#020617] text-slate-200 overflow-hidden font-inter">
            {/* Left Static Panel (Sidebar) */}
            <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col overflow-hidden bg-[#020617] relative">
                {/* Background Decor */}
                <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary-600/5 blur-[120px] pointer-events-none rounded-full"></div>
                <div className="absolute bottom-[-5%] left-[10%] w-[30%] h-[30%] bg-blue-600/5 blur-[100px] pointer-events-none rounded-full"></div>
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.02] pointer-events-none"></div>

                {/* Header (Top Nav) */}
                <Header />

                {/* Scrollable Workspace */}
                <div className="flex-1 overflow-y-auto p-10 custom-scrollbar relative z-10">
                    <AnimatePresence mode="wait">
                        {activeTab === 'dashboard' && (
                            <Dashboard 
                                stats={stats} 
                                bottlenecks={bottlenecks} 
                                suggestions={suggestions} 
                            />
                        )}

                        {activeTab === 'sops' && <SOPAnalysis />}
                        {activeTab === 'workflows' && <WorkflowMonitor />}
                        {activeTab === 'settings' && <Settings />}
                    </AnimatePresence>
                </div>

                {/* Floating Intelligence Layer (Toasts) */}
                <NotificationToast notifications={notifications} />
            </main>
        </div>
    );
}

export default App;
