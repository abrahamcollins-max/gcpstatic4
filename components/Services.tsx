import React from 'react';
import { ClipboardCheck, FileSearch, Handshake, Check, ArrowRight, Activity, ShieldCheck, Microscope } from 'lucide-react';
import { CORE_SERVICES, DETAILED_SERVICES } from '../constants';

interface ServicesProps {
  isFullPage?: boolean;
}

const iconMap = {
  ClipboardCheck: ClipboardCheck,
  FileSearch: FileSearch,
  Handshake: Handshake
};

// Additional Icons for creative visuals
const DecorativeIcons = [Activity, ShieldCheck, Microscope];

const Services: React.FC<ServicesProps> = ({ isFullPage }) => {
  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
       {/* Creative Background Elements using new blues */}
       <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-primary/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
       <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-secondary/5 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/3"></div>

       {/* Wave pattern */}
       <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-[0.03] pointer-events-none">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
            <path d="M0 0 C 30 50 70 50 100 0 L 100 100 L 0 100 Z" fill="#1882C6" />
          </svg>
       </div>

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 relative">
          <div className="inline-block px-3 py-1 bg-brand-primary/10 text-brand-primary rounded-full text-xs font-bold tracking-widest uppercase mb-4">
             {isFullPage ? "Our Expertise" : "Services"}
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark mb-6">
            {isFullPage ? "Comprehensive Solutions" : "Core Services"}
          </h2>
          <p className="text-slate-600 text-lg leading-relaxed mb-4">
            Delivering tailored quality oversight and operational support designed to withstand regulatory scrutiny and improve trial outcomes.
          </p>
        </div>

        {/* Home Page Cards - Clean Grid */}
        {!isFullPage && (
          <div className="grid md:grid-cols-3 gap-8">
            {CORE_SERVICES.map((service, index) => {
              const Icon = iconMap[service.iconName];

              return (
                <div key={index} className="group relative bg-white p-8 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgba(24,130,198,0.1)] transition-all duration-500 border border-slate-100 overflow-hidden hover:-translate-y-2">
                  
                  {/* Hover Gradient Background Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-brand-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Top Accent Line */}
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-primary to-brand-secondary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>

                  {/* Icon Container */}
                  <div className="relative mb-8 inline-block">
                     <div className="absolute inset-0 bg-brand-light rounded-2xl transform rotate-6 group-hover:rotate-12 transition-transform duration-500 group-hover:bg-brand-primary/10"></div>
                     <div className="relative w-20 h-20 bg-white rounded-2xl border border-slate-100 flex items-center justify-center shadow-sm z-10 group-hover:border-brand-primary/30 transition-colors">
                        <Icon size={36} className="text-brand-secondary group-hover:text-brand-primary transition-colors duration-300" strokeWidth={1.5} />
                     </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-brand-dark mb-4 group-hover:text-brand-primary transition-colors relative z-10">
                      {service.title}
                  </h3>
                  
                  <p className="text-slate-600 text-[15px] leading-relaxed relative z-10 group-hover:text-slate-700">
                    {service.description}
                  </p>

                  <div className="absolute bottom-6 right-6 opacity-0 transform translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-brand-primary">
                     <ArrowRight size={20} />
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Full Services Page - Creative Layout */}
        {isFullPage && (
          <div className="flex flex-col gap-24">
             {DETAILED_SERVICES.map((service, idx) => {
               const isEven = idx % 2 === 0;
               const DecorIcon = DecorativeIcons[idx % DecorativeIcons.length];
               
               return (
               <div key={idx} className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 group`}>
                  
                  {/* Visual Side */}
                  <div className="w-full lg:w-1/2 relative">
                      <div className={`relative h-[400px] w-full rounded-3xl overflow-hidden shadow-2xl transition-transform duration-700 hover:scale-[1.02] ${isEven ? 'bg-gradient-to-br from-brand-primary to-brand-secondary' : 'bg-gradient-to-bl from-brand-secondary to-[#0a1e35]'}`}>
                          
                          {/* Abstract geometric shapes */}
                          <div className="absolute top-0 left-0 w-full h-full opacity-20">
                              <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
                                  <path d="M0 100 L 100 0 L 100 100 Z" fill="white" />
                              </svg>
                          </div>

                          {/* Large Number */}
                          <div className="absolute -bottom-10 -right-4 text-[200px] font-bold text-white/10 font-serif leading-none select-none">
                              0{idx + 1}
                          </div>

                          {/* Floating Glass Card with Icon */}
                          <div className="absolute inset-0 flex items-center justify-center">
                              <div className="w-32 h-32 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center shadow-lg animate-float">
                                  <DecorIcon size={64} className="text-white opacity-90" strokeWidth={1} />
                              </div>
                          </div>
                      </div>
                      
                      {/* Decorative Dots */}
                      <div className={`absolute -bottom-6 ${isEven ? '-left-6' : '-right-6'} w-24 h-24 bg-dots-pattern opacity-30`}></div>
                  </div>

                  {/* Content Side */}
                  <div className="w-full lg:w-1/2 space-y-6">
                      <div className="flex items-center gap-4">
                        <span className="text-6xl font-serif font-bold text-brand-primary/20">0{idx + 1}</span>
                        <h3 className="text-3xl font-serif font-bold text-brand-dark">{service.title}</h3>
                      </div>
                      
                      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 group-hover:border-brand-primary/20 transition-colors relative">
                          <p className="text-brand-secondary font-medium text-lg mb-4">{service.summary}</p>
                          <p className="text-slate-600 leading-relaxed mb-6">{service.details}</p>
                          
                          {service.listItems && (
                            <ul className="grid gap-3">
                              {service.listItems.map((item, i) => (
                                <li key={i} className="flex items-start gap-3">
                                  <div className="mt-1.5 w-5 h-5 rounded-full bg-brand-light flex items-center justify-center text-brand-primary shrink-0">
                                     <Check size={12} strokeWidth={3} />
                                  </div>
                                  <span className="text-slate-700 text-sm md:text-base">{item}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                          
                          {/* Top accent border */}
                          <div className="absolute top-0 left-8 right-8 h-1 bg-gradient-to-r from-brand-primary to-brand-secondary rounded-b-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      </div>
                  </div>

               </div>
               );
             })}
          </div>
        )}

      </div>
    </section>
  );
};

export default Services;