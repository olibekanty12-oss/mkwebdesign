import React, { useState } from 'react';
import { Instagram, Facebook } from 'lucide-react';
import { useLanguage } from '@/StudioApp';

const TikTokIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

const SocialLink = ({ href, icon, tooltip }: { href?: string; icon: React.ReactNode; tooltip?: string }) => {
  const [showTooltip, setShowTooltip] = useState(false);
  
  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors hover:scale-110 transform">
        {icon}
      </a>
    );
  }
  
  return (
    <div className="relative" onMouseEnter={() => setShowTooltip(true)} onMouseLeave={() => setShowTooltip(false)}>
      <span className="text-slate-400 hover:text-slate-300 transition-colors cursor-default">
        {icon}
      </span>
      {showTooltip && tooltip && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-slate-800 text-white text-xs rounded-lg whitespace-nowrap shadow-lg border border-slate-700 z-50">
          {tooltip}
          <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 w-2 h-2 bg-slate-800 rotate-45 border-r border-b border-slate-700"></div>
        </div>
      )}
    </div>
  );
};

export const Footer: React.FC = () => {
  const { t, language } = useLanguage();
  const unavailableText = language === 'FR' ? 'Pas encore disponible' : language === 'EN' ? 'Not yet available' : 'Aún no disponible';
  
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
        <div className="flex gap-6 items-center">
          <SocialLink href="https://www.tiktok.com/@mk.web.design?_r=1&_t=ZS-94ny3kPunxg" icon={<TikTokIcon size={24} />} />
          <SocialLink icon={<Instagram size={24} />} tooltip={unavailableText} />
          <SocialLink icon={<Facebook size={24} />} tooltip={unavailableText} />
        </div>
      </div>
    </footer>
  );
};
