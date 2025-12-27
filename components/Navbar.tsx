
import React, { useState, useEffect } from 'react';

interface NavbarProps {
  onNavigate: (view: 'home' | 'contact' | 'menu' | 'about') => void;
  currentView: 'home' | 'contact' | 'menu' | 'about';
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentView }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Gallery', href: '#gallery' },
  ];

  const handleNavLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (currentView !== 'home') {
      e.preventDefault();
      onNavigate('home');
      // Delay slightly to allow the home view to render before scrolling
      setTimeout(() => {
        const element = document.querySelector(href);
        element?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled || currentView !== 'home' ? 'glass-nav py-3 luxury-shadow border-b border-[#F5EBE0]' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <button 
          onClick={() => onNavigate('home')}
          className="text-2xl font-bold serif text-[#8B5E34] tracking-tight hover:opacity-80 transition-opacity"
        >
          The Sugar Lush
        </button>
        
        <div className="hidden md:flex space-x-10 items-center">
          <button 
            onClick={() => onNavigate('about')}
            className={`text-sm font-medium transition-colors duration-300 uppercase tracking-widest ${currentView === 'about' ? 'text-[#8B5E34] border-b border-[#8B5E34]' : 'text-[#4A3F35] hover:text-[#8B5E34]'}`}
          >
            About
          </button>
          <button 
            onClick={() => onNavigate('menu')}
            className={`text-sm font-medium transition-colors duration-300 uppercase tracking-widest ${currentView === 'menu' ? 'text-[#8B5E34] border-b border-[#8B5E34]' : 'text-[#4A3F35] hover:text-[#8B5E34]'}`}
          >
            Menu
          </button>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavLinkClick(e, link.href)}
              className="text-sm font-medium text-[#4A3F35] hover:text-[#8B5E34] transition-colors duration-300 uppercase tracking-widest"
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={() => onNavigate('contact')}
            className={`text-sm font-medium transition-colors duration-300 uppercase tracking-widest ${currentView === 'contact' ? 'text-[#8B5E34] border-b border-[#8B5E34]' : 'text-[#4A3F35] hover:text-[#8B5E34]'}`}
          >
            Contact
          </button>
          <button className="bg-[#8B5E34] text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-[#6D4929] transition-all duration-300 luxury-shadow">
            Shop Online
          </button>
        </div>

        <button className="md:hidden text-[#8B5E34]">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
