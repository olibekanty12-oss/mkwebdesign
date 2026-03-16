import React from 'react';
import { Instagram, Linkedin, Twitter, Facebook } from 'lucide-react';
import { useLanguage } from '@/StudioApp';

export const Footer: React.FC = () => {
  const { t } = useLanguage();
  return (
    <footer className="bg-slate-950 py-8 border-t border-slate-800 dark:border-white/5 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left">
          <a href="#" className="flex items-center justify-center md:justify-start gap-2 mb-2 group">
            <img src="/images/logo.png" alt="MK Studio Logo" className="h-10 w-auto object-contain" />
            <span className="font-heading font-bold text-2xl tracking-tighter text-white">
              <span className="text-orange-500">Studio</span>
            </span>
          </a>
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} {t.footer.rights} <br />{t.footer.desc}
          </p>
        </div>
        <div className="flex gap-6">
          <a href="#" className="text-slate-400 hover:text-white transition-colors hover:scale-110 transform"><Instagram size={24} /></a>
          <a href="#" className="text-slate-400 hover:text-white transition-colors hover:scale-110 transform"><Facebook size={24} /></a>
          <a href="#" className="text-slate-400 hover:text-white transition-colors hover:scale-110 transform"><Twitter size={24} /></a>
          <a href="#" className="text-slate-400 hover:text-white transition-colors hover:scale-110 transform"><Linkedin size={24} /></a>
        </div>
      </div>
    </footer>
  );
};
