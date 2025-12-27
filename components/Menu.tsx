
import React, { useState } from 'react';
import { Category } from '../types';
import { MENU_ITEMS } from '../constants';

interface MenuProps {
  isSection?: boolean;
}

const Menu: React.FC<MenuProps> = ({ isSection = true }) => {
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const [orderedId, setOrderedId] = useState<string | null>(null);

  const categories = ['All', ...Object.values(Category)];

  const filteredItems = activeCategory === 'All' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  const handleOrder = (id: string) => {
    setOrderedId(id);
    setTimeout(() => setOrderedId(null), 2500);
  };

  return (
    <section id="menu" className={`py-24 px-6 ${isSection ? 'bg-[#F5EBE0]/30' : 'bg-[#FDFBF7] min-h-screen'}`}>
      {!isSection && (
        <div className="max-w-4xl mx-auto text-center mb-20 animate-fade-in-up">
           <div className="inline-block px-4 py-1 bg-[#F5EBE0] rounded-full mb-6">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#8B5E34]">The Patisserie Collection</span>
          </div>
          <h1 className="text-5xl md:text-7xl serif text-[#4A3F35] mb-6">Explore Our <br/><span className="italic">Delicacies</span></h1>
          <p className="text-[#6C584C] text-lg font-light leading-relaxed italic max-w-2xl mx-auto">
            A curated selection of artisanal bakes, where traditional Indian flavors meet the elegance of contemporary patisserie.
          </p>
        </div>
      )}

      <div className="max-w-7xl mx-auto text-center mb-16">
        {isSection && (
          <>
            <h2 className="text-4xl md:text-5xl serif mb-4 text-[#4A3F35]">The Collection</h2>
            <p className="text-[#6C584C] font-light italic mb-10">Modern patisserie meets traditional Indian flavors.</p>
          </>
        )}
        <div className="w-24 h-px bg-[#D4A373] mx-auto mb-10"></div>
        
        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat as any)}
              className={`text-[11px] uppercase tracking-[0.2em] pb-2 border-b-2 transition-all duration-300 ${
                activeCategory === cat 
                ? 'border-[#8B5E34] text-[#8B5E34] font-bold' 
                : 'border-transparent text-[#6C584C] hover:text-[#8B5E34]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {filteredItems.map((item) => (
          <div 
            key={item.id} 
            className="group bg-white rounded-3xl overflow-hidden luxury-shadow transition-all duration-500 hover:-translate-y-2"
          >
            <div className="relative h-80 overflow-hidden">
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-sm px-5 py-2 rounded-full shadow-sm">
                <span className="text-[#8B5E34] font-bold text-sm">{item.price}</span>
              </div>
              <div className="absolute bottom-4 left-6">
                 <span className="text-[9px] uppercase tracking-widest bg-[#8B5E34] text-white px-3 py-1 rounded-full">
                  Signature Flavor
                 </span>
              </div>
            </div>
            <div className="p-10">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#D4A373] font-bold mb-3 block">{item.category}</span>
              <h3 className="text-2xl serif mb-4 text-[#4A3F35] group-hover:text-[#8B5E34] transition-colors">{item.name}</h3>
              <p className="text-sm text-[#6C584C] leading-relaxed mb-8 font-light min-h-[3.5rem]">{item.description}</p>
              <button 
                onClick={() => handleOrder(item.id)}
                className={`w-full py-4 rounded-xl border transition-all duration-500 text-[10px] font-bold uppercase tracking-[0.2em] ${
                  orderedId === item.id 
                  ? 'bg-green-50 border-green-200 text-green-700'
                  : 'border-[#D4A373] text-[#8B5E34] hover:bg-[#8B5E34] hover:text-white'
                }`}
              >
                {orderedId === item.id ? 'Added to Experience ✓' : 'Add to Collection'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {!isSection && (
        <div className="max-w-7xl mx-auto mt-24 p-12 rounded-[3rem] bg-[#8B5E34] text-white text-center luxury-shadow overflow-hidden relative">
          <div className="relative z-10">
            <h3 className="serif text-3xl mb-4">Looking for something unique?</h3>
            <p className="font-light text-white/80 max-w-xl mx-auto mb-8">
              Our master patissiers can craft a completely bespoke menu for your special events.
            </p>
            <a href="#contact" className="inline-block bg-[#FDFBF7] text-[#8B5E34] px-10 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#F5EBE0] transition-all">
              Request a Custom Order
            </a>
          </div>
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        </div>
      )}
    </section>
  );
};

export default Menu;
