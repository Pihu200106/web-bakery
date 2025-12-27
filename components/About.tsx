
import React from 'react';

interface AboutProps {
  isSection?: boolean;
}

const About: React.FC<AboutProps> = ({ isSection = true }) => {
  return (
    <div className={isSection ? '' : 'min-h-screen bg-[#FDFBF7]'}>
      {!isSection && (
        <div className="bg-[#F5EBE0]/30 py-24 px-6 border-b border-[#F5EBE0] mb-12">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block px-4 py-1 bg-white rounded-full mb-6 luxury-shadow">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#8B5E34]">Our Story & Philosophy</span>
            </div>
            <h1 className="text-5xl md:text-7xl serif text-[#4A3F35] mb-6">
              The Heart of <br />
              <span className="italic">The Sugar Lush</span>
            </h1>
            <p className="text-[#6C584C] text-lg font-light max-w-2xl mx-auto leading-relaxed italic">
              A journey of flavor, heritage, and the pursuit of artisanal perfection in every handcrafted masterpiece.
            </p>
          </div>
        </div>
      )}

      <section id="about" className={`${isSection ? 'py-24 md:py-32' : 'pb-24 md:pb-32'} px-6 bg-[#FDFBF7]`}>
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-t-full overflow-hidden luxury-shadow">
              <img 
                src="https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=800" 
                alt="Pastry Chef at The Sugar Lush" 
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-8 -right-8 w-48 h-48 border-[1px] border-[#D4A373] rounded-full hidden lg:block opacity-40"></div>
            <div className="absolute top-10 -left-6 bg-white py-4 px-6 luxury-shadow rounded-2xl hidden md:block">
              <p className="serif text-[#8B5E34] text-xl italic font-serif">"Atithi Devo Bhava"</p>
              <p className="text-[10px] uppercase tracking-widest text-[#4A3F35] mt-1">Our philosophy of guest love</p>
            </div>
          </div>

          <div className="space-y-8">
            <div className="inline-block px-4 py-1 bg-[#F5EBE0] rounded-full">
              <span className="text-xs font-bold uppercase tracking-widest text-[#8B5E34]">The Heritage Studio</span>
            </div>
            <h2 className="text-4xl md:text-5xl serif leading-tight text-[#4A3F35]">
              Rooted in tradition, <br />
              <span className="italic">baked for modern luxury.</span>
            </h2>
            <p className="text-[#6C584C] text-lg leading-relaxed font-light">
              The Sugar Lush is a celebration of the Indian spirit of warmth blended with the precision of French patisserie. We believe that true luxury lies in the details—the whisper of green cardamom in a choux pastry, the vibrant hue of hand-picked saffron, and the heartfelt smile that accompanies every box we wrap.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-4">
              <div>
                <h4 className="serif text-2xl mb-2 text-[#8B5E34]">Artisanal Soul</h4>
                <p className="text-sm text-[#6C584C]">Every confection is hand-crafted in small batches to ensure unparalleled quality.</p>
              </div>
              <div>
                <h4 className="serif text-2xl mb-2 text-[#8B5E34]">Indian Botanicals</h4>
                <p className="text-sm text-[#6C584C]">Sourcing organic spices and fruits from local plantations across Bharat.</p>
              </div>
            </div>
            
            {!isSection && (
              <div className="space-y-6 pt-6">
                <p className="text-[#6C584C] text-lg leading-relaxed font-light">
                  Our founder's vision was simple: to bring the world-class standard of global baking to the Indian palate, without losing the soul of Indian hospitality. From the bustling streets of Paris to the spice gardens of Kerala, our inspirations are as diverse as our flavors.
                </p>
                <div className="p-8 rounded-3xl bg-[#F5EBE0]/50 border border-[#F5EBE0] italic text-[#4A3F35] font-light">
                  "Baking is an act of love. When we hand-decorate a cake, we aren't just adding icing; we are weaving a story for a family to remember for a lifetime."
                </div>
              </div>
            )}

            <div className="pt-6">
              <button className="text-[#8B5E34] font-bold uppercase tracking-widest text-sm border-b-2 border-[#8B5E34] pb-1 hover:text-[#6D4929] hover:border-[#6D4929] transition-all">
                Discover Our Roots
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
