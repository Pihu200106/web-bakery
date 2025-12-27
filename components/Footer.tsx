
import React from 'react';

interface FooterProps {
  onNavigate: (view: 'home' | 'contact' | 'menu' | 'about') => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#FDFBF7] pt-20 pb-10 px-6 border-t border-[#F5EBE0]">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <h3 className="text-3xl serif text-[#8B5E34] mb-6">The Sugar Lush</h3>
            <p className="text-[#6C584C] font-light max-w-sm leading-relaxed">
              Elevating the art of the celebration. Our mission is to create moments of pure decadence through artisanal craftsmanship and timeless design.
            </p>
          </div>
          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs text-[#D4A373] mb-6">Explore</h4>
            <ul className="space-y-4 text-sm text-[#6C584C]">
              <li><button onClick={() => onNavigate('about')} className="hover:text-[#8B5E34] transition-colors">Our Story</button></li>
              <li><button onClick={() => onNavigate('menu')} className="hover:text-[#8B5E34] transition-colors">The Collection</button></li>
              <li><button onClick={() => onNavigate('home')} className="hover:text-[#8B5E34] transition-colors">Gallery</button></li>
              <li><button onClick={() => onNavigate('contact')} className="hover:text-[#8B5E34] transition-colors">Contact</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs text-[#D4A373] mb-6">Connect</h4>
            <ul className="space-y-4 text-sm text-[#6C584C]">
              <li><a href="#" className="hover:text-[#8B5E34] transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-[#8B5E34] transition-colors">Pinterest</a></li>
              <li><a href="#" className="hover:text-[#8B5E34] transition-colors">Facebook</a></li>
              <li><a href="#" className="hover:text-[#8B5E34] transition-colors">Newsletter</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-10 border-t border-[#F5EBE0] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] uppercase tracking-widest text-[#D4A373]">
            &copy; {new Date().getFullYear()} The Sugar Lush. All Rights Reserved.
          </p>
          <div className="flex space-x-8 text-[10px] uppercase tracking-widest text-[#D4A373]">
            <a href="#" className="hover:text-[#8B5E34]">Privacy Policy</a>
            <a href="#" className="hover:text-[#8B5E34]">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
