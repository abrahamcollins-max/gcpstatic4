import React from 'react';
import { PARTNERSHIP_APPROACH, ABOUT_PAGE_CONTENT } from '../constants';
import { CheckCircle2, ShieldCheck, TrendingUp, Users } from 'lucide-react';

interface AboutProps {
  isFullPage?: boolean;
}

const About: React.FC<AboutProps> = ({ isFullPage }) => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background Decor */}
      {!isFullPage && (
          <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50 -z-10 skew-x-12 transform translate-x-20"></div>
      )}

      <div className="max-w-[1150px] mx-auto px-5">

        {/* Home Page Content / Partnership Approach */}
        {!isFullPage && (
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Column: Content */}
            <div className="order-2 lg:order-1">
               <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/10 text-brand-accent text-xs font-bold tracking-widest uppercase mb-6">
                 <span className="w-1.5 h-1.5 rounded-full bg-brand-accent"></span>
                 Our Approach
               </div>
               
               <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark mb-6 leading-tight">
                 {PARTNERSHIP_APPROACH.title}
               </h2>
               
               <p className="text-lg text-slate-600 leading-relaxed mb-8 border-l-4 border-brand-accent/20 pl-6">
                 {PARTNERSHIP_APPROACH.text}
               </p>

               <div className="space-y-6">
                 <h3 className="text-xl font-bold text-brand-dark flex items-center gap-2">
                    {PARTNERSHIP_APPROACH.valuesTitle}
                 </h3>
                 <div className="grid sm:grid-cols-1 gap-4">
                    {PARTNERSHIP_APPROACH.values.map((val, idx) => (
                      <div key={idx} className="flex items-start gap-4 p-4 rounded-xl bg-white border border-slate-100 shadow-sm hover:shadow-md hover:border-brand-accent/30 transition-all group">
                         <div className="mt-0.5 min-w-8 h-8 rounded-full bg-brand-light group-hover:bg-brand-accent transition-colors flex items-center justify-center text-brand-accent group-hover:text-white flex-shrink-0">
                            <CheckCircle2 size={16} strokeWidth={2.5} />
                         </div>
                         <span className="text-slate-700 font-medium leading-tight pt-1">{val}</span>
                      </div>
                    ))}
                 </div>
               </div>
            </div>

            {/* Right Column: Creative Image Layout */}
            <div className="order-1 lg:order-2 relative">
               {/* Abstract Shapes behind */}
               <div className="absolute top-10 right-10 w-full h-full bg-brand-main/5 rounded-[40px] -z-10 transform rotate-3"></div>
               
               <div className="relative rounded-[30px] overflow-hidden shadow-2xl group">
                 <img 
                   src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                   alt="Clinical Research Team Collaboration" 
                   className="w-full h-[600px] object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
                 />
                 
                 {/* Gradient Overlay */}
                 <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent opacity-80"></div>
                 
                 {/* Bottom content on image */}
                 <div className="absolute bottom-0 left-0 w-full p-8 text-white">
                    <div className="flex items-center gap-4 mb-2">
                        <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30">
                            <Users size={24} />
                        </div>
                        <div>
                            <p className="font-bold text-lg">Collaborative Oversight</p>
                            <p className="text-white/80 text-sm">Extension of your team</p>
                        </div>
                    </div>
                 </div>
               </div>

               {/* Floating Stat/Feature Card */}
               <div className="hidden md:block absolute -left-10 top-20 bg-white p-5 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] max-w-[220px] border border-slate-100 animate-float">
                  <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-green-50 text-green-600 rounded-lg">
                          <TrendingUp size={20} />
                      </div>
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Impact</span>
                  </div>
                  <p className="text-brand-dark font-bold text-lg leading-tight">
                      Proactive Risk Mitigation
                  </p>
               </div>
            </div>
          </div>
        )}

        {/* Full About Page Content */}
        {isFullPage && (
             <div className="space-y-16">
                  <div className="max-w-4xl mx-auto">
                    <p className="text-xl text-slate-700 leading-relaxed mb-8 first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:text-brand-accent first-letter:float-left first-letter:mr-3">
                      {ABOUT_PAGE_CONTENT.mainText}
                    </p>
                    <div className="bg-brand-light p-8 rounded-2xl border-l-4 border-brand-accent">
                        <p className="text-lg text-slate-700 leading-relaxed italic font-serif">
                          "{ABOUT_PAGE_CONTENT.subText}"
                        </p>
                    </div>
                  </div>

                  {/* FDA vs EMA */}
                  <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-slate-100 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-brand-light rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
                    <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
                    
                    <div className="relative z-10">
                        <h3 className="text-3xl font-serif font-bold text-brand-dark mb-8 text-center">{ABOUT_PAGE_CONTENT.fdaVsEma.title}</h3>
                        <p className="text-slate-600 mb-10 text-center max-w-2xl mx-auto">{ABOUT_PAGE_CONTENT.fdaVsEma.text}</p>
                        <div className="grid md:grid-cols-2 gap-8">
                           {ABOUT_PAGE_CONTENT.fdaVsEma.points.map((point, idx) => (
                             <div key={idx} className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-sm border border-slate-200 hover:border-brand-accent/30 transition-all">
                               <div className="flex gap-4">
                                   <div className="mt-1 w-8 h-8 rounded-full bg-brand-dark text-white flex items-center justify-center font-serif font-bold shrink-0">
                                       {idx === 0 ? 'FDA' : 'EMA'}
                                   </div>
                                   <p className="text-slate-700 font-medium leading-relaxed">{point.split(':')[1] || point}</p>
                               </div>
                             </div>
                           ))}
                        </div>
                    </div>
                  </div>

                  {/* Vendor Positioning */}
                  <div>
                    <h3 className="text-3xl font-serif font-bold text-brand-dark mb-8 text-center">{ABOUT_PAGE_CONTENT.vendorPositioning.title}</h3>
                    <p className="text-slate-600 mb-10 max-w-3xl mx-auto text-center">{ABOUT_PAGE_CONTENT.vendorPositioning.text}</p>
                    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                      {ABOUT_PAGE_CONTENT.vendorPositioning.points.map((point, idx) => (
                        <div key={idx} className="flex flex-col items-center text-center gap-4 p-6 bg-white border border-slate-100 rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all group">
                          <div className="w-12 h-12 rounded-full bg-brand-light group-hover:bg-brand-accent group-hover:text-white transition-colors flex items-center justify-center text-brand-accent">
                              <ShieldCheck size={24} />
                          </div>
                          <span className="text-base font-semibold text-brand-dark">{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>
             </div>
        )}

      </div>
    </section>
  );
};

export default About;