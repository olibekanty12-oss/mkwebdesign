import React, { useState, useEffect } from 'react';
import { Check, CreditCard, MapPin, Smartphone, Star, BarChart3, Fingerprint, Search, TrendingUp, Plus, ArrowUp, ArrowDown, Package, CheckCircle2, Info } from 'lucide-react';
import { getServicesData, COMPANY_PHONE } from '@/constants';
import { Reveal } from './Reveal';
import { Modal } from './Modal';
import { AudioPlayer } from './AudioPlayer';
import { useLanguage } from '@/StudioApp';
import { ServicePackage } from '@/types';

const useTilt = () => {
  const [transform, setTransform] = useState('');
  const [glow, setGlow] = useState({ x: 50, y: 50 });
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - left) / width; const y = (e.clientY - top) / height;
    setTransform(`perspective(1000px) rotateX(${(0.5 - y) * 5}deg) rotateY(${(x - 0.5) * 5}deg) scale3d(1.02, 1.02, 1.02)`);
    setGlow({ x: x * 100, y: y * 100 });
  };
  const handleMouseLeave = () => setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  return { transform, glow, handleMouseMove, handleMouseLeave };
};

const getFeatureIcon = (text: string) => {
  const t = text.toLowerCase();
  if (t.includes('pay') || t.includes('wave') || t.includes('pago')) return <CreditCard size={18} />;
  if (t.includes('map') || t.includes('localisation') || t.includes('ubicación')) return <MapPin size={18} />;
  if (t.includes('ia') || t.includes('recommandeur') || t.includes('recomendador')) return <Fingerprint size={18} />;
  if (t.includes('mobile') || t.includes('app') || t.includes('ios') || t.includes('móvil')) return <Smartphone size={18} />;
  if (t.includes('stock') || t.includes('analytics') || t.includes('monitoring') || t.includes('gestión')) return <BarChart3 size={18} />;
  if (t.includes('référencement') || t.includes('seo') || t.includes('google') || t.includes('posicionamiento')) return <TrendingUp size={18} />;
  if (t.includes('recherche') || t.includes('search') || t.includes('búsqueda')) return <Search size={18} />;
  return <Check size={18} strokeWidth={3} />;
};

const CustomPackBuilder = () => {
  const { language, t } = useLanguage();
  const SERVICES_DATA = getServicesData(language);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [allFeatures, setAllFeatures] = useState<string[]>([]);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const features = new Set<string>();
    SERVICES_DATA.forEach(cat => cat.packages.forEach(pkg => pkg.features.forEach(f => features.add(f))));
    setAllFeatures(Array.from(features));
  }, [language]);

  const toggleFeature = (feature: string) => {
    if (isConfirmed) return;
    setSelectedFeatures(prev => prev.includes(feature) ? prev.filter(f => f !== feature) : [...prev, feature]);
  };

  return (
    <div className="mt-20 relative w-full max-w-5xl mx-auto">
      <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-violet-500/10 blur-3xl rounded-full pointer-events-none"></div>
      <div className="relative bg-white dark:bg-slate-900/90 backdrop-blur-xl border border-orange-500/30 rounded-3xl overflow-hidden shadow-2xl shadow-orange-500/5">
        <div className="p-8 border-b border-orange-500/20 flex flex-col md:flex-row justify-between items-center gap-6 bg-orange-500/5">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-500/10 text-orange-500 rounded-full text-xs font-mono font-bold uppercase mb-2 border border-orange-500/20"><Package size={14} />{t.services.customPack.badge}</div>
            <h3 className="text-3xl font-heading font-black text-slate-900 dark:text-white uppercase">{t.services.customPack.title}</h3>
            <p className="text-slate-500 dark:text-slate-400 mt-2 font-light">{t.services.customPack.desc}</p>
          </div>
          <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 px-5 py-2.5 bg-slate-100 dark:bg-white/5 hover:bg-orange-500 hover:text-white transition-all rounded-xl font-mono text-xs font-bold uppercase border border-slate-200 dark:border-white/10"><Info size={16} />{t.services.learnMore}</button>
        </div>
        <div className="p-4 sm:p-8 grid gap-8 sm:gap-12">
          <div className={`transition-all duration-500 ${selectedFeatures.length === 0 ? 'opacity-50' : 'opacity-100'}`}>
            <div className="flex items-center justify-between mb-6">
              <h4 className="text-lg font-heading font-bold text-orange-500 flex items-center gap-2"><ArrowUp size={18} /> {t.services.customPack.configTitle}</h4>
              {isConfirmed && <span className="text-green-500 font-mono text-xs font-bold flex items-center gap-1"><CheckCircle2 size={14} /> {t.services.customPack.validated}</span>}
            </div>
            <div className="min-h-[100px] bg-slate-50 dark:bg-black/20 rounded-2xl p-4 sm:p-6 border-2 border-dashed border-orange-500/20 flex flex-wrap gap-2 sm:gap-3 content-start">
              {selectedFeatures.length === 0 ? (
                <div className="w-full h-full flex items-center justify-center text-slate-400 font-mono text-xs text-center py-8">{t.services.customPack.empty}</div>
              ) : (
                selectedFeatures.map((feature, idx) => (
                  <button key={`sel-${idx}`} onClick={() => toggleFeature(feature)} disabled={isConfirmed} className="group flex items-center gap-2 px-4 py-3 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl shadow-lg border border-orange-500/30 hover:border-red-500/50 transition-all">
                    <span className="text-orange-500">{getFeatureIcon(feature)}</span>
                    <span className="font-heading font-bold text-sm">{feature}</span>
                    {!isConfirmed && <div className="w-5 h-5 rounded-full bg-slate-100 dark:bg-white/10 flex items-center justify-center group-hover:bg-red-500 group-hover:text-white transition-colors ml-2">×</div>}
                  </button>
                ))
              )}
            </div>
          </div>
          {!isConfirmed && (
            <div>
              <div className="flex items-center gap-2 mb-6 text-slate-400"><ArrowDown size={18} /><h4 className="text-sm font-mono font-bold uppercase">{t.services.customPack.available}</h4></div>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {allFeatures.filter(f => !selectedFeatures.includes(f)).map((feature, idx) => (
                  <button key={`avail-${idx}`} onClick={() => toggleFeature(feature)} className="flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 bg-slate-50 dark:bg-white/5 text-slate-500 dark:text-slate-400 rounded-lg border border-transparent hover:border-orange-500/30 hover:bg-orange-500/10 hover:text-orange-600 transition-all text-xs sm:text-sm">
                    <Plus size={14} /><span className="text-sm font-medium">{feature}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
          <div className="flex flex-col md:flex-row justify-end gap-4 border-t border-orange-500/20 pt-8 mt-4">
            {isConfirmed ? (
              <>
                <button onClick={() => { setIsConfirmed(false); setSelectedFeatures([]); }} className="px-6 py-4 text-slate-500 hover:text-slate-900 dark:hover:text-white font-mono text-xs font-bold uppercase transition-colors">{t.services.customPack.modify}</button>
                <a href={`https://wa.me/${COMPANY_PHONE}?text=${encodeURIComponent(language === 'FR' ? `Bonjour Studio, je souhaite commander mon Pack Personnalisé avec: ${selectedFeatures.join(', ')}` : language === 'EN' ? `Hello Studio, I would like to order my Custom Pack with: ${selectedFeatures.join(', ')}` : `Hola Studio, me gustaría pedir mi Pack Personalizado con: ${selectedFeatures.join(', ')}`)}`} target="_blank" rel="noreferrer" className="px-10 py-4 bg-orange-500 text-white font-heading font-bold text-sm uppercase tracking-widest rounded-xl shadow-xl shadow-orange-500/20 hover:scale-105 transition-all">{t.services.customPack.order}</a>
              </>
            ) : (
              <button onClick={() => { if (selectedFeatures.length > 0) setIsConfirmed(true); }} disabled={selectedFeatures.length === 0} className="px-10 py-4 bg-slate-900 dark:bg-white text-white dark:text-black font-heading font-bold text-sm uppercase tracking-widest rounded-xl shadow-xl hover:bg-orange-500 dark:hover:bg-orange-500 dark:hover:text-white transition-all disabled:opacity-50">{t.services.customPack.validate}</button>
            )}
          </div>
        </div>
      </div>
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={t.services.customPack.learnMoreTitle}>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg">{t.services.customPack.learnMoreDesc}</p>
      </Modal>
    </div>
  );
};

const ServiceCard = ({ pkg, categoryTitle }: { pkg: ServicePackage; categoryTitle: string }) => {
  const { transform, glow, handleMouseMove, handleMouseLeave } = useTilt();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { language, t } = useLanguage();

  return (
    <div className="relative h-full transition-all duration-300 ease-out" style={{ transform }} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
      <div className="h-full bg-gradient-to-br from-white via-slate-50 to-orange-50/30 dark:from-slate-900/90 dark:via-slate-900/80 dark:to-orange-900/20 backdrop-blur-2xl border border-orange-500/30 p-5 flex flex-col relative overflow-hidden rounded-3xl group hover:border-orange-500/60 hover:shadow-[0_0_50px_rgba(249,115,22,0.15)] transition-all"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h10v10H0zm20 0h10v10H20zm20 0h10v10H40zM10 10h10v10H10zm20 0h10v10H30zM0 20h10v10H0zm20 0h10v10H20zm20 0h10v10H40zM10 30h10v10H10zm20 0h10v10H30zM0 40h10v10H0zm20 0h10v10H20zm20 0h10v10H40zM10 50h10v10H10zm20 0h10v10H30z' fill='%23f97316' fill-opacity='0.03' fill-rule='evenodd'/%3E%3C/svg%3E")`,
        }}>
        {/* Glow effect following cursor */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-[1]" style={{ background: `radial-gradient(400px circle at ${glow.x}% ${glow.y}%, rgba(249,115,22,0.15), transparent 60%)` }}></div>
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-orange-500/10 rounded-full blur-[60px] pointer-events-none"></div>
        <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-violet-500/10 rounded-full blur-[60px] pointer-events-none"></div>
        <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-orange-500 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700 z-20"></div>
        {pkg.isPopular && (
          <div className="absolute top-0 right-0 z-20">
            <span className="bg-gradient-to-bl from-orange-500 to-violet-600 text-white text-[11px] font-bold font-heading px-5 py-2 uppercase tracking-wider shadow-lg rounded-bl-2xl block">{t.services.popular}</span>
          </div>
        )}
        <div className="mb-6 relative z-10 pt-4 px-2">
          <h4 className="text-2xl font-heading font-black text-slate-900 dark:text-white mb-3 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors uppercase tracking-tight">{pkg.title}</h4>
          <div className="text-3xl font-mono font-bold text-slate-700 dark:text-slate-300 mb-3 tracking-tighter">{pkg.price}</div>
          {pkg.recommendedFor && <p className="text-xs text-orange-600 dark:text-orange-300 font-mono flex items-center gap-2 bg-orange-50 dark:bg-orange-900/20 py-1.5 px-3 w-fit rounded-full border border-orange-200 dark:border-orange-500/30"><Star size={12} fill="currentColor" /> {pkg.recommendedFor}</p>}
        </div>
        <div className="mb-8 relative z-20 flex items-center justify-between border-b border-orange-500/20 pb-6 mx-2 gap-3">
          <button onClick={() => setIsModalOpen(true)} className="flex-1 flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-heading text-xs font-bold uppercase tracking-widest rounded-xl shadow-xl shadow-orange-500/30 hover:scale-105 transition-all"><Info size={16} /><span>{t.services.learnMore}</span></button>
          {language === 'FR' && pkg.audioUrl && <div className="flex-shrink-0"><AudioPlayer audioUrl={pkg.audioUrl} /></div>}
        </div>
        <div className="flex-grow relative z-10 min-h-[200px] px-2">
          <ul className="space-y-3">
            {pkg.features.map((feature: string, idx: number) => (
              <li key={idx} className="flex items-center p-2.5 rounded-xl border border-transparent hover:bg-slate-50 dark:hover:bg-white/5 transition-all duration-300 group/item">
                <div className="mr-4 flex-shrink-0 text-slate-400 dark:text-slate-600 bg-slate-100 dark:bg-white/5 p-2 rounded-lg group-hover/item:text-orange-500 transition-colors">{getFeatureIcon(feature)}</div>
                <span className="text-base md:text-lg font-heading font-medium text-slate-600 dark:text-slate-400 group-hover/item:text-slate-900 dark:group-hover/item:text-slate-200 transition-colors">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-auto pt-10 border-t border-orange-500/20 mx-2">
          <a href={`https://wa.me/${COMPANY_PHONE}?text=${encodeURIComponent(language === 'FR' ? `Bonjour, je suis intéressé par le pack ${categoryTitle} - ${pkg.title}` : language === 'EN' ? `Hello, I'm interested in the ${categoryTitle} - ${pkg.title} pack` : `Hola, estoy interesado en el pack ${categoryTitle} - ${pkg.title}`)}`} target="_blank" rel="noreferrer" className={`w-full block py-5 text-center text-sm font-heading font-bold uppercase tracking-widest transition-all duration-500 relative z-10 border rounded-xl shadow-lg btn-shimmer ${pkg.isPopular ? 'bg-gradient-to-r from-orange-500 to-violet-600 text-white border-transparent hover:shadow-[0_0_30px_rgba(249,115,22,0.4)] hover:scale-[1.02]' : 'bg-transparent text-slate-900 dark:text-white border-slate-300 dark:border-white/20 hover:border-orange-500 hover:text-orange-500 hover:bg-orange-500/5'}`}>{t.services.choosePlan}</a>
        </div>
      </div>
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={`${t.services.detailsTitle} ${pkg.title}`}>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg">{pkg.salesScript}</p>
      </Modal>
    </div>
  );
};

export const Services: React.FC = () => {
  const { language, t } = useLanguage();
  const SERVICES_DATA = getServicesData(language);

  return (
    <section id="services" className="py-16 md:py-20 relative z-10 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12 space-y-4">
          <Reveal width="100%">
            <div className="inline-block bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold font-mono text-xs px-4 py-2 rounded-full mb-4 shadow-lg shadow-orange-500/10">{t.services.badge}</div>
            <h2 className="font-heading text-2xl sm:text-4xl md:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight">
              {t.services.title.split('&')[0]} & <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-violet-500">{t.services.title.split('&')[1]}</span>
            </h2>
          </Reveal>
        </div>
        <div className="space-y-20">
          {SERVICES_DATA.map((category, catIndex) => (
            <div key={category.id} className="relative">
              <div className="flex flex-col md:flex-row items-end gap-6 mb-12 border-b border-slate-200 dark:border-white/10 pb-6">
                <div className="relative">
                  <span className="text-9xl font-heading font-black absolute -top-16 -left-8 text-slate-100 dark:text-white/[0.03] select-none -z-10">0{catIndex + 1}</span>
                  <h3 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 dark:text-white">{category.title}</h3>
                </div>
                <p className="text-slate-500 font-mono text-sm md:pb-2 max-w-md ml-auto text-right">{category.description}</p>
              </div>
              <div className={`grid grid-cols-1 sm:grid-cols-2 ${category.packages.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-3 xl:grid-cols-4'} gap-6`}>
                {category.packages.map((pkg, index) => (
                  <div key={pkg.title} id={`pkg-${pkg.title}`}>
                    <Reveal delay={index * 0.1} width="100%"><ServiceCard pkg={pkg} categoryTitle={category.title} /></Reveal>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
