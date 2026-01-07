import React from 'react';
import { WHO_WE_SUPPORT } from '../constants';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const Partners: React.FC = () => {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          
          {/* Left Content */}
          <div className="order-2 lg:order-1">
            <div className="mb-10">
              <div className="inline-block px-3 py-1 bg-brand-light text-brand-dark rounded-full text-xs font-bold tracking-widest uppercase mb-4 border border-brand-dark/5">
                Who We Support
              </div>
              <h2 className="text-4xl font-serif font-bold text-brand-dark mb-6 leading-tight">
                Tailored Solutions for <br/>
                <span className="text-brand-accent">Every Stakeholder</span>
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed">
                Whether you are a site, CRO, or sponsor, our methodologies adapt to your specific operational reality and regulatory risks.
              </p>
            </div>
            
            <div className="space-y-6">
              {WHO_WE_SUPPORT.map((partner, index) => (
                <div key={index} className="group p-6 rounded-xl border border-slate-100 bg-white hover:border-brand-accent/30 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-10 h-10 rounded-full bg-brand-light flex items-center justify-center text-brand-accent group-hover:bg-brand-accent group-hover:text-white transition-colors">
                       <CheckCircle2 size={20} />
                    </div>
                    <h4 className="text-xl font-bold text-brand-dark">{partner.title}</h4>
                  </div>
                  <p className="text-slate-600 pl-14 leading-relaxed text-sm md:text-base">
                    {partner.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Images - Fixed Layout & Real Images */}
          <div className="order-1 lg:order-2 relative">
             <div className="absolute inset-0 bg-brand-accent/5 rounded-[3rem] -rotate-3 scale-105 -z-10"></div>
             
             <div className="grid grid-cols-2 gap-4">
                 <div className="col-span-2 relative group overflow-hidden rounded-2xl shadow-xl h-64">
                   <img 
                     src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800" 
                     className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" 
                     alt="Clinical Research Team" 
                   />
                   <div className="absolute inset-0 bg-brand-dark/10 group-hover:bg-transparent transition-colors"></div>
                 </div>
                 
                 <div className="relative group overflow-hidden rounded-2xl shadow-xl h-48">
                   <img 
                      src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=400" 
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" 
                      alt="Data Analysis" 
                   />
                 </div>
                 
                 <div className="relative group overflow-hidden rounded-2xl shadow-xl h-48 mt-8">
                   <img 
                      src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=400" 
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" 
                      alt="Laboratory Review" 
                   />
                   <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/60 to-transparent">
                      <span className="text-white text-xs font-bold uppercase tracking-wide">Global Standards</span>
                   </div>
                 </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Partners;