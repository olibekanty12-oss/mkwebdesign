import React, { useState } from 'react';
import { MapPin, Phone, Mail, ArrowRight, Send, Globe } from 'lucide-react';
import { Reveal } from './Reveal';
import { COMPANY_PHONE } from '@/constants';
import { useLanguage } from '@/StudioApp';

const MKLogoWatermark = () => (
  <svg viewBox="0 0 200 100" className="w-full h-full opacity-[0.03] dark:opacity-[0.05] pointer-events-none select-none">
    <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fontSize="80" fontWeight="900" fontFamily="sans-serif" fill="currentColor">
      MK
    </text>
  </svg>
);

const FloatingInput = ({ label, type = "text", placeholder = "", value, onChange }: { label: string; type?: string; placeholder?: string; value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }) => (
  <div className="relative group">
    <input type={type} required value={value} onChange={onChange} className="peer w-full bg-slate-100 dark:bg-slate-900/60 border border-slate-200 dark:border-white/10 px-6 pt-6 pb-3 text-slate-900 dark:text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/50 transition-all placeholder-transparent font-light rounded-xl text-sm" placeholder={placeholder} />
    <label className="absolute left-6 text-slate-500 font-mono pointer-events-none uppercase tracking-wide transition-all duration-200 peer-placeholder-shown:text-sm peer-placeholder-shown:top-4 peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:text-orange-500 peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:text-orange-500 top-1.5 text-[10px]">{label}</label>
  </div>
);

export const Contact: React.FC = () => {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({ firstName: '', lastName: '', subject: language === 'FR' ? 'Site E-commerce (Pack Business/Elite)' : (language === 'EN' ? 'E-commerce Site (Business/Elite Pack)' : 'Sitio E-commerce (Pack Business/Elite)'), message: '' });

  const getWhatsAppMessage = (data: typeof formData) => {
    const { firstName, lastName, subject, message } = data;
    if (language === 'FR') {
      return `Bonjour MK Studio,\n\nJe suis *${firstName} ${lastName}*.\n\n📋 *Projet :* ${subject}\n\n💬 *Message :*\n${message}\n\nMerci de me recontacter.`;
    } else if (language === 'EN') {
      return `Hello MK Studio,\n\nI am *${firstName} ${lastName}*.\n\n📋 *Project:* ${subject}\n\n💬 *Message:*\n${message}\n\nPlease get back to me.`;
    }
    return `Hola MK Studio,\n\nSoy *${firstName} ${lastName}*.\n\n📋 *Proyecto:* ${subject}\n\n💬 *Mensaje:*\n${message}\n\nPor favor, contáctenme.`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const waMessage = getWhatsAppMessage(formData);
    window.open(`https://wa.me/${COMPANY_PHONE}?text=${encodeURIComponent(waMessage)}`, '_blank');
  };

  const whatsappProMessage = language === 'FR' 
    ? `Bonjour MK Studio, je souhaite discuter d'un projet.` 
    : language === 'EN' 
    ? `Hello MK Studio, I would like to discuss a project.` 
    : `Hola MK Studio, me gustaría hablar sobre un proyecto.`;

  return (
    <section id="contact" className="py-10 md:py-14 relative overflow-hidden z-10 bg-slate-50 dark:bg-slate-950 transition-colors duration-500">
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-violet-500/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div className="space-y-6 md:space-y-8 flex flex-col justify-center order-1 lg:order-1">
            <Reveal>
              <div className="inline-block px-4 py-2 mb-4 rounded-xl border border-orange-500/30 bg-orange-500 text-white font-mono text-xs uppercase tracking-widest shadow-lg shadow-orange-500/20">{t.contact.badge}</div>
              <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-4 leading-tight">{t.contact.title}</h2>
              <p className="text-slate-600 dark:text-slate-400 text-base mb-5 max-w-md border-l-4 border-orange-500 pl-6 leading-relaxed rounded-l-sm">{t.contact.desc}</p>
            </Reveal>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-1 lg:gap-6">
              {[
                { icon: <Mail />, title: "EMAIL DIRECT", content: "mkdesign365x@gmail.com", href: `mailto:mkdesign365x@gmail.com?subject=${encodeURIComponent(language === 'FR' ? 'Demande de projet - MK Design' : language === 'EN' ? 'Project Request - MK Design' : 'Solicitud de proyecto - MK Design')}&body=${encodeURIComponent(language === 'FR' ? 'Bonjour MK Design,\n\nJe suis intéressé(e) par vos services et j\'aimerais discuter d\'un projet.\n\nType de projet :\nBudget estimé :\nDélai souhaité :\n\nMerci de me recontacter.\n\nCordialement' : language === 'EN' ? 'Hello MK Design,\n\nI am interested in your services and would like to discuss a project.\n\nProject type:\nEstimated budget:\nDesired timeline:\n\nPlease get back to me.\n\nBest regards' : 'Hola MK Design,\n\nEstoy interesado/a en sus servicios y me gustaría hablar sobre un proyecto.\n\nTipo de proyecto:\nPresupuesto estimado:\nPlazo deseado:\n\nPor favor, contáctenme.\n\nSaludos cordiales')}` },
                { icon: <Phone />, title: "WHATSAPP PRO", content: `+${COMPANY_PHONE}`, href: `https://wa.me/${COMPANY_PHONE}?text=${encodeURIComponent(whatsappProMessage)}` },
                { icon: <MapPin />, title: "STUDIO", content: t.contact.info.location, href: "#" },
                { icon: <Globe />, title: "HOURS", content: t.contact.info.hours, href: "#" }
              ].map((item, idx) => (
                <Reveal delay={0.1 + (idx * 0.1)} key={idx}>
                  <a href={item.href} target={item.href.startsWith('http') ? "_blank" : "_self"} rel="noreferrer" className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 group cursor-pointer p-3 rounded-2xl hover:bg-white/50 dark:hover:bg-white/5 transition-colors border border-transparent hover:border-slate-200 dark:hover:border-white/5 shadow-sm hover:shadow-lg h-full">
                    <div className="text-slate-400 dark:text-slate-500 group-hover:text-orange-500 transition-colors p-3 lg:p-4 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-100 dark:border-white/5 flex-shrink-0">
                      {React.cloneElement(item.icon as React.ReactElement, { size: 20 })}
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-mono text-[9px] lg:text-[10px] text-orange-500 uppercase tracking-widest mb-0.5 font-bold">{item.title}</h4>
                      <p className="text-slate-900 dark:text-white font-heading text-sm lg:text-lg font-bold break-all group-hover:underline decoration-orange-500/30 underline-offset-4 decoration-2 leading-tight">{item.content}</p>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
          <div className="order-2 lg:order-2 perspective-1000">
            <Reveal delay={0.2}>
              <div className="relative p-2 bg-gradient-to-br from-slate-200 to-slate-100 dark:from-white/10 dark:to-transparent rounded-3xl shadow-2xl">
                <div className="absolute -right-4 -top-4 w-20 h-20 bg-orange-500/20 rounded-full blur-xl animate-pulse"></div>
                <div className="absolute -left-4 -bottom-4 w-24 h-24 bg-violet-500/20 rounded-full blur-xl animate-pulse delay-700"></div>
                <div className="relative bg-white/80 dark:bg-slate-900/95 backdrop-blur-xl rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10">
                  <div className="h-14 bg-slate-50 dark:bg-white/5 flex items-center justify-between px-6 border-b border-slate-200 dark:border-white/5">
                    <div className="flex gap-2"><div className="w-3 h-3 rounded-full bg-red-400/80"></div><div className="w-3 h-3 rounded-full bg-orange-400/80"></div><div className="w-3 h-3 rounded-full bg-green-400/80"></div></div>
                    <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400 uppercase tracking-wider"><Globe size={12} />Secure_Transmission_V2</div>
                  </div>
                  <div className="pt-4 sm:pt-6 pb-4 sm:pb-6 px-4 sm:px-8 md:px-10 relative">
                    <div className="absolute inset-0 z-0 flex items-center justify-center text-slate-900 dark:text-white">
                      <MKLogoWatermark />
                    </div>
                    <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                        <FloatingInput label={t.contact.form.firstName} placeholder="Jean" value={formData.firstName} onChange={(e) => setFormData({...formData, firstName: e.target.value})} />
                        <FloatingInput label={t.contact.form.lastName} placeholder="Koffi" value={formData.lastName} onChange={(e) => setFormData({...formData, lastName: e.target.value})} />
                      </div>
                      <div className="relative group">
                        <select className="peer w-full bg-slate-100 dark:bg-slate-900/60 border border-slate-200 dark:border-white/10 px-6 pt-6 pb-3 text-slate-900 dark:text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/50 transition-all appearance-none rounded-xl cursor-pointer font-light text-sm" value={formData.subject} onChange={(e) => setFormData({...formData, subject: e.target.value})}>
                          <option>{t.contact.form.project}...</option>
                          <option>{language === 'FR' ? 'Site E-commerce (Pack Business/Elite)' : language === 'EN' ? 'E-commerce Site (Business/Elite Pack)' : 'Sitio E-commerce (Pack Business/Elite)'}</option>
                          <option>{language === 'FR' ? 'Site Vitrine (Pack Starter)' : language === 'EN' ? 'Showcase Site (Starter Pack)' : 'Sitio Vitrina (Pack Starter)'}</option>
                          <option>{language === 'FR' ? 'Application Mobile' : language === 'EN' ? 'Mobile Application' : 'Aplicación Móvil'}</option>
                          <option>{language === 'FR' ? 'Branding & Design' : language === 'EN' ? 'Branding & Design' : 'Branding y Diseño'}</option>
                        </select>
                        <label className="absolute left-6 top-1.5 text-[10px] text-orange-500 font-mono pointer-events-none uppercase tracking-wide">{t.contact.form.project}</label>
                        <div className="absolute right-6 top-6 pointer-events-none text-slate-400"><ArrowRight size={14} className="rotate-90" /></div>
                      </div>
                      <div className="relative group">
                        <textarea rows={3} required className="peer w-full bg-slate-100 dark:bg-slate-900/60 border border-slate-200 dark:border-white/10 px-6 pt-6 pb-3 text-slate-900 dark:text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/50 transition-all placeholder-transparent resize-none font-light rounded-xl text-sm" placeholder="Message" value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})}></textarea>
                        <label className="absolute left-6 font-mono pointer-events-none uppercase tracking-wide transition-all duration-200 text-slate-500 peer-placeholder-shown:text-sm peer-placeholder-shown:top-4 peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:text-orange-500 peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:text-orange-500 top-1.5 text-[10px]">{t.contact.form.message}</label>
                      </div>
                      <button type="submit" className="w-full group bg-slate-900 dark:bg-white text-white dark:text-black font-bold font-mono text-sm py-4 mt-2 flex items-center justify-center gap-3 hover:bg-orange-500 dark:hover:bg-orange-400 hover:text-white transition-all relative overflow-hidden rounded-xl shadow-lg shadow-orange-500/10">
                        <span className="relative z-10">{t.contact.form.send}</span>
                        <Send className="relative z-10 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        <div className="absolute inset-0 bg-orange-500 dark:bg-orange-400 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
