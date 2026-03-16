import React, { useEffect, useState, useRef } from 'react';
import { Reveal } from './Reveal';
import { Cpu, Zap, Lock, Code2, Info } from 'lucide-react';
import { Modal } from './Modal';
import { AudioPlayer } from './AudioPlayer';
import { useLanguage } from '@/StudioApp';

const DecryptedText: React.FC<{ text: string; className?: string }> = ({ text, className }) => {
  const [displayText, setDisplayText] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLSpanElement>(null);
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+';

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setIsVisible(true); }, { threshold: 0.5 });
    if (elementRef.current) observer.observe(elementRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) { setDisplayText(text.split('').map(() => chars[Math.floor(Math.random() * chars.length)]).join('')); return; }
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(text.split('').map((letter, index) => index < iteration ? text[index] : chars[Math.floor(Math.random() * chars.length)]).join(''));
      if (iteration >= text.length) clearInterval(interval);
      iteration += 1 / 3;
    }, 30);
    return () => clearInterval(interval);
  }, [isVisible, text]);

  return <span ref={elementRef} className={`${className} inline-block min-w-[1em] whitespace-pre`} style={{ fontVariantNumeric: 'tabular-nums' }}>{displayText || text.split('').map(() => ' ').join('')}</span>;
};

export const About: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { language, t } = useLanguage();
  const features = [
    { icon: <Code2 />, ...t.about.features[0] },
    { icon: <Cpu />, ...t.about.features[1] },
    { icon: <Lock />, ...t.about.features[2] },
    { icon: <Zap />, ...t.about.features[3] }
  ];

  return (
    <section id="about" className="py-10 md:py-14 bg-slate-50 dark:bg-slate-950 relative overflow-hidden transition-colors duration-500 z-20">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(249,115,22,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(249,115,22,0.03)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]"></div>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div className="relative order-2 lg:order-1 group perspective-1000">
            <Reveal width="100%">
              <div className="relative z-10 overflow-hidden border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-slate-900/50 rounded-2xl shadow-2xl">
                <img src="/images/about.jpg" alt="MK Design Experts" className="w-full h-[200px] sm:h-[250px] lg:h-[300px] object-cover opacity-90 grayscale hover:grayscale-0 transition-all duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent pointer-events-none"></div>
                <div className="absolute bottom-6 left-6 font-mono text-white text-xs bg-orange-500/80 px-3 py-1 rounded backdrop-blur-md border border-orange-400/50">SYSTEM_CORE::ONLINE</div>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/10 to-transparent w-full h-[10%] animate-scanline pointer-events-none"></div>
              </div>
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-orange-500/50 hidden md:block rounded-tl-3xl"></div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-orange-500/50 hidden md:block rounded-br-3xl"></div>
              <div className="mt-5 relative bg-white dark:bg-slate-900/80 backdrop-blur-md border border-orange-500/20 rounded-2xl p-4 shadow-xl shadow-orange-500/5 overflow-hidden group/vision hover:border-orange-500/40 transition-colors">
                <div className="absolute top-0 left-0 w-1 h-full bg-orange-500 group-hover/vision:w-1.5 transition-all"></div>
                <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white mb-3 uppercase flex items-center gap-2">
                  <Zap size={18} className="text-orange-500" />{t.about.visionBadge}
                </h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-3 font-light">{t.about.visionShort}</p>
                <div className="flex items-center gap-3">
                  <button onClick={() => setIsModalOpen(true)} className="flex-1 flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-mono text-xs font-bold uppercase rounded-xl shadow-lg hover:shadow-orange-500/30 transition-all hover:scale-[1.02]">
                    <Info size={14} />{t.about.learnMore}
                  </button>
                  {language === 'FR' && (
                    <AudioPlayer audioUrl="https://puliueseswapftgvqtpy.supabase.co/storage/v1/object/public/community-images/MK_vision.mp3" />
                  )}
                </div>
              </div>
            </Reveal>
          </div>
          <div className="order-1 lg:order-2 space-y-5 md:space-y-6">
            <Reveal width="100%">
              <div className="inline-block bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold font-mono text-xs px-4 py-2 rounded-full mb-4 shadow-lg">{t.about.badge}</div>
              <h2 className="font-heading text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-4 text-slate-900 dark:text-white leading-tight break-words">
                <DecryptedText text={t.about.title} className="text-slate-900 dark:text-white" />
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg leading-relaxed mb-6 font-light">{t.about.desc1}</p>
              <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg leading-relaxed">{t.about.desc2}</p>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((item, idx) => (
                <Reveal delay={0.2 + idx * 0.1} key={idx}>
                  <div className="flex items-start gap-4 p-4 border-l-2 border-slate-200 dark:border-white/10 hover:border-orange-500 transition-colors hover:bg-slate-50 dark:hover:bg-white/5 rounded-r-lg">
                    <div className="text-slate-400 dark:text-slate-500 mt-1">{React.cloneElement(item.icon as React.ReactElement, { size: 20 })}</div>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm font-heading mb-1">{item.title}</h4>
                      <p className="text-xs text-slate-500 font-mono">{item.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={t.about.visionTitle}>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg">{t.about.visionFull}</p>
      </Modal>
    </section>
  );
};
