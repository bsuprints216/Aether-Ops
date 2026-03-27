import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, Zap } from 'lucide-react';
import { Notification } from '../../types';

interface NotificationToastProps {
    notifications: Notification[];
}

const NotificationToast: React.FC<NotificationToastProps> = ({ notifications }) => {
    return (
        <div className="fixed bottom-10 right-10 z-50 flex flex-col gap-3 w-80 pointer-events-none">
            <AnimatePresence>
                {notifications.map(note => (
                    <motion.div
                        key={note.id}
                        initial={{ opacity: 0, x: 50, scale: 0.9, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, scale: 0.9, filter: 'blur(5px)', transition: { duration: 0.2 } }}
                        className={`pointer-events-auto p-4 rounded-[1.25rem] border shadow-2xl flex items-start gap-3 backdrop-blur-3xl transition-all duration-300 ${note.type === 'alert'
                                ? 'bg-rose-950/40 border-rose-500/30 text-rose-100 shadow-rose-900/20'
                                : 'bg-primary-950/40 border-primary-500/30 text-primary-100 shadow-primary-900/20'
                            }`}
                    >
                        <div className={`p-2 rounded-lg ${note.type === 'alert' ? 'bg-rose-500/20' : 'bg-primary-500/20'}`}>
                            {note.type === 'alert' ? <AlertCircle size={16} /> : <Zap size={16} />}
                        </div>
                        <div className="flex-1">
                            <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] opacity-60 mb-1">Aether Sentinel</div>
                            <div className="text-xs font-semibold leading-relaxed tracking-tight">{note.text}</div>
                            <div className="mt-2 flex items-center gap-1.5 cursor-pointer group/action">
                                <span className="text-[10px] font-bold uppercase tracking-widest text-white/50 group-hover/action:text-white transition-colors">Acknowledge</span>
                                <div className="h-px flex-1 bg-white/5 group-hover/action:bg-white/20 transition-all"></div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
};

export default NotificationToast;
