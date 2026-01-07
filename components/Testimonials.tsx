import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Quote, Star } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section className="py-32 bg-brand-primary text-white relative overflow-hidden">
      
      {/* Top Wave Separator (Transition from White -> Blue) */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-20">
         <svg className="relative block w-[calc(100%+1.3px)] h-[60px] md:h-[120px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" preserveAspectRatio="none">
            {/* Deepest/Tallest wave - Secondary Blue (Darker) */}
            <path fill="#254F7D" fillOpacity="1" d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"></path>
            {/* Shallower wave - White (Matches previous section background) */}
            <path fill="#ffffff" fillOpacity="1" d="M0,128L48,144C96,160,192,192,288,186.7C384,181,480,139,576,133.3C672,128,768,160,864,181.3C960,203,1056,213,1152,197.3C1248,181,1344,139,1392,117.3L1440,96L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"></path>
        </svg>
      </div>

      {/* Background patterns */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent pointer-events-none"></div>

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6 drop-shadow-sm">Trusted by Industry Leaders</h2>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto font-light">
              See what our partners say about our collaborative approach to inspection readiness.
            </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <div key={index} className="relative p-10 bg-[#254F7D] rounded-xl border border-white/5 shadow-lg hover:shadow-2xl transition-all duration-300 group">
              {/* Decorative Quote Mark */}
              <div className="absolute -top-6 -right-6 bg-white text-brand-primary w-14 h-14 rounded-xl rotate-12 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <Quote size={24} className="fill-current" />
              </div>

              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <blockquote className="text-lg md:text-xl leading-relaxed mb-8 font-serif text-white">
                  "{testimonial.quote}"
              </blockquote>
              
              <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white font-bold text-sm ring-2 ring-white/20">
                      {testimonial.author.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                      <div className="font-bold text-white tracking-wide text-sm">{testimonial.author}</div>
                      {testimonial.role && <div className="text-blue-200 text-xs uppercase tracking-wider mt-0.5">{testimonial.role}</div>}
                  </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Bottom Wave Separator */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-20">
        <svg className="relative block w-[calc(100%+1.3px)] h-[80px] md:h-[120px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" preserveAspectRatio="none">
             {/* Dark Blue Layer (Behind) */}
            <path fill="#254F7D" fillOpacity="1" d="M0,64L48,80C96,96,192,128,288,128C384,128,480,96,576,112C672,128,768,192,864,213.3C960,235,1056,213,1152,202.7C1248,192,1344,192,1392,192L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
             {/* Light Layer (Front) - Matches next section */}
            <path fill="#f0f9ff" fillOpacity="1" d="M0,160L48,176C96,192,192,224,288,218.7C384,213,480,171,576,165.3C672,160,768,192,864,213.3C960,235,1056,245,1152,229.3C1248,213,1344,171,1392,149.3L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>
    </section>
  );
};

export default Testimonials;