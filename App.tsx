import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Partners from './components/Partners';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { PageName } from './types';

// Helper component for inner page headers with multi-colored wave effect
const PageHeader = ({ title, bgColor = "#f0f9ff" }: { title: string; bgColor?: string }) => (
  <div className="bg-brand-dark pt-32 pb-36 text-center text-white relative">
    <div className="relative z-10 animate-fade-in-up">
      <h1 className="text-4xl md:text-5xl font-bold font-serif tracking-tight">{title}</h1>
    </div>
    
    {/* Multi-colored Wave Separator */}
    <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-0">
      <svg className="relative block w-[calc(100%+1.3px)] h-[80px] md:h-[120px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" preserveAspectRatio="none">
          {/* Secondary Blue Layer */}
          <path fill="#254F7D" fillOpacity="1" d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
          
          {/* Primary Blue Layer */}
          <path fill="#1882C6" fillOpacity="1" d="M0,256L48,261.3C96,267,192,277,288,266.7C384,256,480,224,576,213.3C672,203,768,213,864,234.7C960,256,1056,288,1152,277.3C1248,267,1344,213,1392,186.7L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
          
          {/* Final BG Layer (Transition to next section color) */}
          <path fill={bgColor} fillOpacity="1" d="M0,288L48,272C96,256,192,224,288,197.3C384,171,480,149,576,165.3C672,181,768,235,864,250.7C960,267,1056,245,1152,250.7C1248,256,1344,288,1392,304L1440,320L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
      </svg>
    </div>
  </div>
);

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<PageName>('home');

  const renderContent = () => {
    switch (activePage) {
      case 'home':
        return (
          <>
            <Hero setPage={setActivePage} />
            <About isFullPage={false} />
            <Services isFullPage={false} />
            <Partners />
            <Testimonials />
            <Contact />
          </>
        );
      case 'about':
        return (
          <div>
             <PageHeader title="About Us" bgColor="#ffffff" />
             <About isFullPage={true} />
             <Contact />
          </div>
        );
      case 'services':
        return (
          <div>
             <PageHeader title="Our Services" bgColor="#f8fafc" />
             <Services isFullPage={true} />
             <Contact />
          </div>
        );
      case 'contact':
        return (
          <div className="min-h-screen flex flex-col">
              <PageHeader title="Contact Us" bgColor="#f8fafc" />
             <Contact />
          </div>
        )
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar activePage={activePage} setPage={setActivePage} />
      <main className="flex-grow">
        {renderContent()}
      </main>
      <Footer />
    </div>
  );
};

export default App;