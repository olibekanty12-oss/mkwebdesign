import React from 'react';
import { Reveal } from './Reveal';
import { useLanguage } from '@/StudioApp';

export const Quote: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-14 md:py-18 bg-slate-900 dark:bg-slate-950 relative overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] invert dark:invert-0"></div>
      
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <Reveal width="100%">
          <blockquote className="font-serif text-2xl md:text-5xl italic leading-tight text-white mb-8">
            {t.quote.text}
          </blockquote>
          <div className="w-16 md:w-24 h-1 bg-orange-500 mx-auto rounded-full"></div>
        </Reveal>
      </div>
    </section>
  );
};
