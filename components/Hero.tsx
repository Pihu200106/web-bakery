
import React from 'react';

interface HeroProps {
  onContactClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onContactClick }) => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&q=80&w=1920" 
          alt="Luxury Artisanal Cake" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/10 to-[#FDFBF7]"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <div className="animate-fade-in-up">
          <h2 className="text-[#FDFBF7] uppercase tracking-[0.4em] text-xs md:text-sm font-semibold mb-6">Artistry in Every Crumb</h2>
          <h1 className="text-6xl md:text-9xl text-white serif mb-4 leading-tight">
            The Sugar <br />
            <span className="italic">Lush</span>
          </h1>
          <div className="w-24 h-px bg-white/40 mx-auto mb-8"></div>
          <p className="text-lg md:text-2xl text-[#FDFBF7]/90 mb-12 max-w-2xl mx-auto font-light leading-relaxed italic">
            Bespoke cakes and delicate confections, <br className="hidden md:block" /> where luxury meets decadence.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a 
              href="#menu" 
              className="bg-[#FDFBF7] text-[#8B5E34] px-12 py-5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#F5EBE0] transition-all duration-300 luxury-shadow w-full sm:w-auto"
            >
              The Collection
            </a>
            <button 
              onClick={onContactClick}
              className="border border-white/60 text-white px-12 py-5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-all duration-300 backdrop-blur-sm w-full sm:w-auto"
            >
              Order Bespoke
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a href="#about" className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer group">
        <div className="flex flex-col items-center">
          <span className="text-[10px] text-white/60 uppercase tracking-widest mb-4 group-hover:text-white transition-colors">Discover More</span>
          <div className="w-px h-16 bg-gradient-to-b from-white to-transparent"></div>
        </div>
      </a>
    </section>
  );
};

export default Hero;
