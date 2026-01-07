import React from 'react';
import { FOOTER_LINKS } from '../constants';
import { Activity, Linkedin, Twitter, Mail, ArrowRight, MapPin, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-secondary text-slate-300 relative font-sans mt-24">
      {/* Wave Top Separator - Transitions from Contact (Light) to Footer (Secondary Blue) */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none transform -translate-y-full z-10">
        <svg className="relative block w-[calc(100%+1.3px)] h-[100px] md:h-[150px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" preserveAspectRatio="none">
             {/* Primary Blue Layer */}
            <path fill="#1882C6" fillOpacity="1" d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
            
             {/* Secondary Blue Layer (Main Footer Color) */}
            <path fill="#254F7D" fillOpacity="1" d="M0,256L48,261.3C96,267,192,277,288,266.7C384,256,480,224,576,213.3C672,203,768,213,864,234.7C960,256,1056,288,1152,277.3C1248,267,1344,213,1392,186.7L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
            
             {/* Final Base */}
            <path fill="#254F7D" fillOpacity="1" d="M0,288L48,272C96,256,192,224,288,197.3C384,171,480,149,576,165.3C672,181,768,235,864,250.7C960,267,1056,245,1152,250.7C1248,256,1344,288,1392,304L1440,320L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>

      {/* Background with Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-secondary via-[#1a3a5e] to-brand-dark z-0"></div>
      
      <div className="max-w-[1200px] mx-auto px-6 pt-12 pb-10 relative z-10">
        
        <div className="grid lg:grid-cols-12 gap-12 mb-16">
            
            {/* Brand Section */}
            <div className="lg:col-span-4 space-y-6">
                <div className="flex items-center gap-3">
                    <div className="bg-white/5 border border-white/10 p-2 rounded-lg text-brand-primary backdrop-blur-sm">
                        <Activity size={28} strokeWidth={1.5} />
                    </div>
                    <div>
                        <span className="block font-serif font-bold text-2xl text-white tracking-tight leading-none">GCP Clinical</span>
                        <span className="block text-[10px] uppercase tracking-[0.25em] text-slate-500 font-bold mt-1">Consultants</span>
                    </div>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
                    Partnering with the clinical research industry to ensure quality, integrity, and patient safety in every trial.
                </p>
                <div className="space-y-3 pt-2">
                    <div className="flex items-center gap-3 text-sm text-slate-400 group cursor-pointer hover:text-brand-primary transition-colors">
                        <MapPin size={16} />
                        <span>Research Triangle Park, NC</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-slate-400 group cursor-pointer hover:text-brand-primary transition-colors">
                        <Phone size={16} />
                        <span>+1 (888) 555-0123</span>
                    </div>
                </div>
            </div>

            {/* Links Sections */}
            <div className="lg:col-span-2 lg:col-start-6">
                <h4 className="text-white font-bold mb-6 text-xs uppercase tracking-widest text-brand-primary">Services</h4>
                <ul className="space-y-3">
                    {FOOTER_LINKS[0].links.map((link) => (
                        <li key={link.label}>
                            <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors block py-1 hover:translate-x-1 duration-300">
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="lg:col-span-2">
                <h4 className="text-white font-bold mb-6 text-xs uppercase tracking-widest text-brand-primary">Company</h4>
                <ul className="space-y-3">
                    {FOOTER_LINKS[1].links.map((link) => (
                        <li key={link.label}>
                            <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors block py-1 hover:translate-x-1 duration-300">
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Newsletter */}
            <div className="lg:col-span-4">
                <h4 className="text-white font-bold mb-6 text-xs uppercase tracking-widest text-brand-primary">Subscribe</h4>
                <p className="text-sm text-slate-400 mb-4">
                    Join our newsletter for the latest regulatory updates.
                </p>
                <div className="flex gap-2">
                    <input 
                        type="email" 
                        placeholder="Enter your email" 
                        className="w-full bg-white/5 border border-white/10 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary/50 text-white transition-all placeholder:text-slate-600"
                    />
                    <button className="bg-brand-primary hover:bg-brand-primary/80 text-white px-4 rounded-md transition-colors flex items-center justify-center">
                        <ArrowRight size={18} />
                    </button>
                </div>
                
                <div className="flex gap-4 mt-8">
                     {[Linkedin, Twitter, Mail].map((Icon, i) => (
                         <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-white hover:text-brand-primary transition-all duration-300">
                            <Icon size={18} />
                         </a>
                     ))}
                </div>
            </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
            <p>© {year} GCP Clinical Trials, LLC. All Rights Reserved.</p>
            <div className="flex gap-6">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms</a>
                <a href="#" className="hover:text-white transition-colors">Cookies</a>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;