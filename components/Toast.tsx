import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, X } from 'lucide-react';

interface ToastProps {
    message: string;
    type: 'success' | 'error';
    isVisible: boolean;
    onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, type, isVisible, onClose }) => {
    useEffect(() => {
        if (isVisible) {
            const timer = setTimeout(() => {
                onClose();
            }, 3000); // Auto close after 3 seconds
            return () => clearTimeout(timer);
        }
    }, [isVisible, onClose]);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0, y: 50, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.9 }}
                    className="fixed bottom-8 right-8 z-50 flex items-center gap-4 bg-[#1e293b] border border-slate-700 pl-4 pr-2 py-3 rounded-xl shadow-2xl shadow-black/50 overflow-hidden"
                >
                    {/* Status Line */}
                    <div className={`absolute left-0 top-0 bottom-0 w-1 ${type === 'success' ? 'bg-green-500' : 'bg-red-500'}`} />

                    {/* Icon */}
                    <div className={`${type === 'success' ? 'text-green-500' : 'text-red-500'}`}>
                        {type === 'success' ? <CheckCircle size={24} /> : <XCircle size={24} />}
                    </div>

                    {/* Content */}
                    <div className="mr-4">
                        <h4 className={`font-bold text-sm ${type === 'success' ? 'text-green-500' : 'text-red-500'}`}>
                            {type === 'success' ? 'Success' : 'Error'}
                        </h4>
                        <p className="text-slate-300 text-sm whitespace-nowrap">{message}</p>
                    </div>

                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-white transition-colors"
                    >
                        <X size={16} />
                    </button>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Toast;
