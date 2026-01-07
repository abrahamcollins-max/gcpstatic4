import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../constants';
import { PageName } from '../types';

interface NavbarProps {
  activePage: PageName;
  setPage: (page: PageName) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activePage, setPage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (page: PageName) => {
    setPage(page);
    setIsOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <header 
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        scrolled || activePage !== 'home'
          ? 'bg-brand-dark/95 backdrop-blur-md shadow-md py-2' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-[1150px] mx-auto px-5 flex justify-between items-center">
        {/* Logo */}
        <div 
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => handleNavClick('home')}
        >
           <img 
             src="https://i.ibb.co/wFnWrVFP/Screenshot-2026-01-07-150434.png" 
             alt="GCP Clinical Trials, LLC" 
             className="h-12 md:h-14 object-contain rounded-md"
           />
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.page)}
              className={`font-medium text-sm tracking-wide transition-colors ${
                activePage === link.page 
                  ? 'text-brand-primary' 
                  : 'text-white/80 hover:text-white'
              }`}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick('contact')}
            className="bg-brand-primary hover:bg-brand-primary/80 text-white px-6 py-2.5 rounded-md font-semibold text-sm transition-all shadow-lg hover:shadow-brand-primary/20"
          >
            Get in Touch
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div className={`md:hidden absolute w-full left-0 top-full bg-brand-dark border-t border-white/10 transition-all duration-300 origin-top ${isOpen ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0 pointer-events-none'}`}>
          <nav className="flex flex-col gap-1 p-5">
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.page)}
                className="text-white/90 font-medium py-3 px-4 rounded-lg hover:bg-white/10 text-left transition-colors"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick('contact')}
              className="mt-4 bg-brand-primary text-white px-5 py-3 rounded-lg text-center font-semibold"
            >
              Get in Touch
            </button>
          </nav>
      </div>
    </header>
  );
};

export default Navbar;