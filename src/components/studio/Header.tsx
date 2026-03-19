import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Sun, Moon, Globe, ChevronDown } from 'lucide-react';
import { getNavLinks } from '@/constants';
import { useTheme, useLanguage } from '@/StudioApp';
import { useTextToSpeech } from '@/hooks/useTextToSpeech';
import { Language } from '@/translations';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { isDark, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const { stop } = useTextToSpeech();
  const langRef = useRef<HTMLDivElement>(null);
  const NAV_LINKS = getNavLinks(language);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 20);
          const sections = NAV_LINKS.map(link => link.href.substring(1));
          const scrollPosition = window.scrollY + 150;
          for (const section of sections) {
            const element = document.getElementById(section);
            if (element && element.offsetTop <= scrollPosition && (element.offsetTop + element.offsetHeight) > scrollPosition) {
              setActiveSection(section);
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [NAV_LINKS]);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : 'unset';
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(event.target as Node)) setIsLangOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const smoothScrollTo = (e: React.MouseEvent<HTMLElement>, link: { href: string }) => {
    e.preventDefault();
    stop();
    const targetId = link.href.substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      setIsMobileMenuOpen(false);
      const headerOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      const startPosition = window.pageYOffset;
      const distance = offsetPosition - startPosition;
      const duration = 1200;
      let start: number | null = null;
      const easeInOutCubic = (t: number) => t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
      const step = (timestamp: number) => {
        if (!start) start = timestamp;
        const progress = timestamp - start;
        const percentage = Math.min(progress / duration, 1);
        window.scrollTo(0, startPosition + distance * easeInOutCubic(percentage));
        if (progress < duration) window.requestAnimationFrame(step);
      };
      window.requestAnimationFrame(step);
      setActiveSection(targetId);
    }
  };

  const headerBgClass = isScrolled || isMobileMenuOpen
    ? 'bg-slate-900/95 dark:bg-white/95 backdrop-blur-md border-b border-slate-800 dark:border-slate-200 py-4 shadow-lg transition-all duration-300'
    : 'bg-transparent py-6';
  const textColorClass = isScrolled || isMobileMenuOpen ? 'text-white dark:text-slate-900' : 'text-slate-900 dark:text-white';
  const navLinkColorClass = (isActive: boolean) => {
    if (isActive) return 'text-orange-500 font-bold';
    if (isScrolled || isMobileMenuOpen) return 'text-slate-300 dark:text-slate-600 hover:text-white dark:hover:text-black';
    return 'text-slate-600 dark:text-slate-300 hover:text-orange-500';
  };
  const themeIconClass = isScrolled || isMobileMenuOpen
    ? 'text-slate-300 dark:text-slate-600 hover:bg-white/10 dark:hover:bg-slate-200'
    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-white/10';
  const handleLanguageChange = (lang: Language) => { setLanguage(lang); setIsLangOpen(false); };

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 will-change-transform ${headerBgClass}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#home" onClick={(e) => smoothScrollTo(e, NAV_LINKS[0])} className="relative z-50 cursor-pointer flex items-center gap-2">
          <img src="/images/logo.png" alt="MK Studio Logo" className="h-10 w-auto object-contain" />
          <span className={`font-heading font-extrabold text-2xl tracking-tighter ${textColorClass}`}>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-violet-500">Studio</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center space-x-8">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a key={link.name} href={link.href} onClick={(e) => smoothScrollTo(e, link)}
                className={`relative text-sm font-mono font-medium transition-colors group overflow-hidden cursor-pointer ${navLinkColorClass(isActive)}`}>
                <span className={`block transition-transform duration-300 ease-in-out ${isActive ? '-translate-y-full' : 'group-hover:-translate-y-full'}`}>{link.name}</span>
                <span className={`absolute top-0 left-0 block transition-transform duration-300 ease-in-out text-orange-500 ${isActive ? 'translate-y-0' : 'translate-y-full group-hover:translate-y-0'}`}>{link.name}</span>
                {isActive && <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.8)]"></span>}
              </a>
            );
          })}
          <div className="flex items-center gap-2">
            <button onClick={toggleTheme} className={`p-2 rounded-full transition-colors ${themeIconClass}`} aria-label="Toggle Theme">
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <div className="relative" ref={langRef}>
              <button onClick={() => setIsLangOpen(!isLangOpen)} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-all duration-300 ${isScrolled || isMobileMenuOpen ? 'border-slate-700 dark:border-slate-300 text-white dark:text-slate-900' : 'border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white'}`}>
                <Globe size={14} /><span className="text-xs font-bold font-mono">{language}</span>
                <ChevronDown size={12} className={`transition-transform duration-300 ${isLangOpen ? 'rotate-180' : ''}`} />
              </button>
              <div className={`absolute top-full right-0 mt-2 py-2 w-28 bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 transition-all duration-300 z-[60] ${isLangOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-2 invisible'}`}>
                {(['FR', 'EN', 'ES'] as Language[]).map((lang) => (
                  <button key={lang} onClick={() => handleLanguageChange(lang)} className={`w-full px-4 py-2 text-left text-xs font-bold font-mono transition-colors flex items-center justify-between ${language === lang ? 'text-orange-500 bg-orange-50/50 dark:bg-orange-500/10' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-orange-500'}`}>
                    {lang === 'FR' ? 'Français' : lang === 'EN' ? 'English' : 'Español'}
                    {language === lang && <div className="w-1.5 h-1.5 rounded-full bg-orange-500"></div>}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </nav>

        <div className="hidden md:block">
          <a href="#contact" onClick={(e) => smoothScrollTo(e, NAV_LINKS[NAV_LINKS.length - 1])}
            className={`px-6 py-2.5 border font-mono text-xs font-bold rounded transition-all duration-300 backdrop-blur-md shadow-lg shadow-orange-500/20 cursor-pointer ${isScrolled ? 'bg-white text-slate-900 border-white hover:bg-orange-500 hover:text-white dark:bg-slate-900 dark:text-white dark:border-slate-900 dark:hover:bg-orange-500' : 'bg-slate-900 dark:bg-white/10 border-transparent dark:border-orange-500/20 text-white hover:bg-orange-500'}`}>
            &lt;{t.nav.quote} /&gt;
          </a>
        </div>

        <div className="md:hidden flex items-center gap-2 z-50">
          <button onClick={toggleTheme} className={`p-2 rounded-full transition-colors ${themeIconClass}`} aria-label="Toggle Theme">
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <div className="relative" ref={langRef}>
            <button onClick={() => setIsLangOpen(!isLangOpen)} className={`flex items-center gap-1 px-2.5 py-1.5 rounded-full border transition-all duration-300 ${isScrolled || isMobileMenuOpen ? 'border-slate-700 dark:border-slate-300 text-white dark:text-slate-900' : 'border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white'}`}>
              <Globe size={13} /><span className="text-[10px] font-bold font-mono">{language}</span>
              <ChevronDown size={10} className={`transition-transform duration-300 ${isLangOpen ? 'rotate-180' : ''}`} />
            </button>
            <div className={`absolute top-full right-0 mt-2 py-2 w-28 bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 transition-all duration-300 z-[60] ${isLangOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-2 invisible'}`}>
              {(['FR', 'EN', 'ES'] as Language[]).map((lang) => (
                <button key={lang} onClick={() => handleLanguageChange(lang)} className={`w-full px-4 py-2 text-left text-xs font-bold font-mono transition-colors flex items-center justify-between ${language === lang ? 'text-orange-500 bg-orange-50/50 dark:bg-orange-500/10' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-orange-500'}`}>
                  {lang === 'FR' ? 'Français' : lang === 'EN' ? 'English' : 'Español'}
                  {language === lang && <div className="w-1.5 h-1.5 rounded-full bg-orange-500"></div>}
                </button>
              ))}
            </div>
          </div>
          <button className={`relative p-2 ${textColorClass}`} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label="Toggle Menu">
            {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      <div className={`md:hidden fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsMobileMenuOpen(false)}></div>
      <div className={`md:hidden fixed top-0 right-0 bottom-0 w-[75%] max-w-[320px] z-50 flex flex-col items-center justify-center gap-4 overflow-y-auto transition-transform duration-500 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'} bg-slate-900 dark:bg-white shadow-2xl`}>
        <button onClick={() => setIsMobileMenuOpen(false)} className={`absolute top-6 right-6 p-2 ${textColorClass}`}><X size={28} /></button>
        {NAV_LINKS.map((link) => {
          const isActive = activeSection === link.href.substring(1);
          return (
            <a key={link.name} href={link.href} className={`text-base font-heading font-bold transition-all cursor-pointer ${isActive ? 'text-orange-500' : 'text-white dark:text-slate-900 hover:text-orange-500'}`} onClick={(e) => smoothScrollTo(e, link)}>{link.name}</a>
          );
        })}
        <div className="w-16 h-[1px] bg-slate-700 dark:bg-slate-300 my-1"></div>
        <a href="#contact" className="px-5 py-2.5 bg-orange-500 text-white font-bold font-mono text-xs rounded-xl shadow-xl shadow-orange-500/20" onClick={(e) => smoothScrollTo(e, NAV_LINKS[NAV_LINKS.length - 1])}>{t.nav.startProject}</a>
      </div>
    </header>
  );
};
