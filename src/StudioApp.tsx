import React, { createContext, useContext, useState } from 'react';
import { Header } from '@/components/studio/Header';
import { Hero } from '@/components/studio/Hero';
import { Services } from '@/components/studio/Services';
import { About } from '@/components/studio/About';
import { Contact } from '@/components/studio/Contact';
import { Footer } from '@/components/studio/Footer';
import { Examples } from '@/components/studio/Examples';
import { Quote } from '@/components/studio/Quote';
import { Background } from '@/components/studio/Background';
import { Cursor } from '@/components/studio/Cursor';
import { ParallaxFloatingItems } from '@/components/studio/ParallaxFloatingItems';
import { SplashScreen } from '@/components/studio/SplashScreen';
import { Language, translations } from '@/translations';

type ThemeContextType = { isDark: boolean; toggleTheme: () => void; };
const ThemeContext = createContext<ThemeContextType>({ isDark: false, toggleTheme: () => {} });
export const useTheme = () => useContext(ThemeContext);

type LanguageContextType = { language: Language; setLanguage: (lang: Language) => void; t: any; };
const LanguageContext = createContext<LanguageContextType>({ language: 'FR', setLanguage: () => {}, t: translations.FR });
export const useLanguage = () => useContext(LanguageContext);

function StudioApp() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });
  const [showSplash, setShowSplash] = useState(true);
  const [language, setLanguage] = useState<Language>('FR');
  const toggleTheme = () => setIsDark(!isDark);
  const t = translations[language];

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      <LanguageContext.Provider value={{ language, setLanguage, t }}>
        {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
        <div className={`${isDark ? 'dark' : ''} transition-colors duration-500`}>
          <div className="font-sans text-slate-900 dark:text-slate-200 antialiased selection:bg-orange-500 selection:text-white relative bg-slate-50 dark:bg-slate-950 min-h-screen transition-colors duration-500">
            <Cursor />
            <Background />
            <ParallaxFloatingItems />
            <div className="relative z-10">
              <Header />
              <main className="flex flex-col">
                <Hero />
                <About />
                <Services />
                <Examples />
                <Quote />
                <Contact />
              </main>
              <Footer />
            </div>
          </div>
        </div>
      </LanguageContext.Provider>
    </ThemeContext.Provider>
  );
}

export default StudioApp;
