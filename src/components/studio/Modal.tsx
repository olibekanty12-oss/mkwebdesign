import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '@/StudioApp';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  const { t } = useLanguage();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-orange-500/20 overflow-hidden animate-zoom-in">
        <div className="p-6 border-b border-slate-100 dark:border-white/5 flex items-center justify-between bg-orange-500/5">
          <h3 className="text-xl font-heading font-bold text-slate-900 dark:text-white uppercase tracking-tight">{title}</h3>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 text-slate-500 dark:text-slate-400 transition-colors">
            <X size={24} />
          </button>
        </div>
        <div className="p-8 max-h-[70vh] overflow-y-auto custom-scrollbar">
          <div className="prose prose-slate dark:prose-invert max-w-none">{children}</div>
        </div>
        <div className="p-6 border-t border-slate-100 dark:border-white/5 flex justify-end">
          <button onClick={onClose} className="px-8 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold font-mono text-sm rounded-xl hover:bg-orange-500 dark:hover:bg-orange-400 transition-all">
            {t.modal.close}
          </button>
        </div>
      </div>
    </div>
  );
};
