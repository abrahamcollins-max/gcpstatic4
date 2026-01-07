import React from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_CONTENT } from '../constants';
import { PageName } from '../types';

interface HeroProps {
  setPage: (page: PageName) => void;
}

const Hero: React.FC<HeroProps> = ({ setPage }) => {
  const bgImage = "https://i.ibb.co/hxq8sTs6/cabinet-de-conseil-en-strategie-pilotage-sur-mesure-pour-accelerer-votre-croissance.jpg";

  return (
    <section className="relative min-h-[90vh] flex items-center pt-32 pb-48 overflow-hidden bg-brand-dark">
      
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 animate-fade-in-up"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: '30% center',
        }}
      ></div>

      {/* Overlays for Text Readability */}
      {/* Base dark tint */}
      <div className="absolute inset-0 bg-brand-dark/70 z-0"></div>
      {/* Gradient using new blues */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-secondary/90 via-brand-dark/80 to-transparent z-0"></div>
      
      {/* Subtle Noise Texture */}
      <div className="absolute inset-0 opacity-20 z-0 pointer-events-none mix-blend-overlay" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E")` }}>
      </div>

      {/* Content Container */}
      <div className="max-w-[1250px] mx-auto px-6 w-full relative z-10">
        
        <div className="max-w-2xl space-y-8 animate-fade-in-up">
            
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/10 backdrop-blur-md w-fit shadow-sm hover:bg-white/15 transition-colors cursor-default">
              <div className="w-2 h-2 rounded-full bg-brand-primary animate-pulse shadow-[0_0_8px_rgba(24,130,198,0.8)]"></div>
              <span className="text-[11px] font-bold tracking-[0.15em] text-blue-100 uppercase">Trusted Clinical Partners</span>
            </div>

            <div className="space-y-6">
              <h1 className="text-5xl lg:text-7xl font-serif font-bold leading-[1.05] text-white tracking-tight drop-shadow-lg">
                {HERO_CONTENT.title}
              </h1>
              <p className="text-2xl text-blue-50/90 font-light font-sans leading-relaxed tracking-wide drop-shadow-md">
                 {HERO_CONTENT.subtitle}
              </p>
            </div>
            
            <p className="text-slate-200 text-lg leading-relaxed font-light border-l border-brand-primary pl-6 drop-shadow">
              {HERO_CONTENT.description}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 pt-6">
              <button 
                onClick={() => setPage('contact')}
                className="group px-8 py-4 bg-brand-primary hover:bg-[#1572b0] text-white rounded-lg font-bold shadow-[0_10px_30px_rgba(24,130,198,0.3)] transition-all hover:shadow-[0_15px_40px_rgba(24,130,198,0.5)] hover:-translate-y-1"
              >
                <span className="flex items-center gap-2">
                  Schedule a Consultation <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </span>
              </button>
              
              <button 
                onClick={() => setPage('services')}
                className="group px-8 py-4 bg-white/5 border border-white/30 hover:bg-white/10 text-white rounded-lg font-bold transition-all hover:border-white/60 backdrop-blur-sm"
              >
                Learn More
              </button>
            </div>
          </div>

      </div>

      {/* Multi-layered Wave Separator showing both blues */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-20">
        <svg className="relative block w-[calc(100%+1.3px)] h-[120px] md:h-[180px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" preserveAspectRatio="none">
            {/* Darker Blue Layer */}
            <path fill="#254F7D" fillOpacity="1" d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
            
            {/* Primary Blue Layer */}
            <path fill="#1882C6" fillOpacity="1" d="M0,256L48,261.3C96,267,192,277,288,266.7C384,256,480,224,576,213.3C672,203,768,213,864,234.7C960,256,1056,288,1152,277.3C1248,267,1344,213,1392,186.7L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
            
            {/* White Layer (Top) */}
            <path fill="#ffffff" fillOpacity="1" d="M0,288L48,272C96,256,192,224,288,197.3C384,171,480,149,576,165.3C672,181,768,235,864,250.7C960,267,1056,245,1152,250.7C1248,256,1344,288,1392,304L1440,320L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;