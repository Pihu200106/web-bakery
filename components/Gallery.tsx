
import React from 'react';
import { GALLERY_ITEMS } from '../constants';

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-24 px-6 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto mb-16 text-center">
        <h2 className="text-4xl md:text-5xl serif mb-4 text-[#4A3F35]">The Gallery</h2>
        <p className="text-[#6C584C] italic font-light">Capturing the beauty in every grain.</p>
      </div>

      <div className="max-w-7xl mx-auto columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
        {GALLERY_ITEMS.map((item) => (
          <div 
            key={item.id} 
            className={`relative overflow-hidden rounded-2xl break-inside-avoid luxury-shadow group cursor-pointer`}
          >
            <img 
              src={item.url} 
              alt={item.alt} 
              className="w-full h-auto object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
              <span className="text-white text-xs uppercase tracking-[0.3em] border border-white/40 px-6 py-2 rounded-full backdrop-blur-sm">
                View Detail
              </span>
            </div>
          </div>
        ))}
      </div>
      
      <div className="text-center mt-16">
        <a 
          href="https://instagram.com" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="inline-flex items-center space-x-2 text-[#8B5E34] hover:text-[#6D4929] transition-colors"
        >
          <span className="text-sm font-bold uppercase tracking-widest">Follow us @GoldenCrumb</span>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
            <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.917 3.917 0 0 0-1.417.923A3.927 3.927 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.174.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.916 3.916 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.926 3.926 0 0 0-.923-1.417A3.911 3.911 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.999 0h.001zm1.638 1.088c.796.036 1.228.168 1.516.28.383.148.657.323.942.608.285.285.459.559.608.942.112.288.244.72.28 1.516.036.797.047 1.036.047 3.144 0 2.108-.01 2.347-.047 3.144-.036.797-.168 1.228-.28 1.516a2.642 2.642 0 0 1-.608.942 2.642 2.642 0 0 1-.942.608c-.288.112-.72.244-1.516.28-.797.036-1.036.047-3.144.047-2.108 0-2.347-.01-3.144-.047-.797-.036-1.228-.168-1.516-.28a2.642 2.642 0 0 1-.942-.608 2.642 2.642 0 0 1-.608-.942c-.112-.288-.244-.72-.28-1.516-.036-.797-.047-1.036-.047-3.144 0-2.108.01-2.347.047-3.144.036-.797.168-1.228.28-1.516.148-.383.323-.657.608-.942.285-.285.559-.459.942-.608.288-.112.72-.244 1.516-.28.797-.036 1.036-.047 3.144-.047 2.108 0 2.347.01 3.144.047h.001zM8 3.891A4.109 4.109 0 1 0 12.109 8 4.109 4.109 0 0 0 8 3.891zm0 6.78A2.67 2.67 0 1 1 8 5.33a2.67 2.67 0 0 1 0 5.341zm4.09-6.986a1.04 1.04 0 1 1 0 2.08 1.04 1.04 0 0 1 0-2.08z"/>
          </svg>
        </a>
      </div>
    </section>
  );
};

export default Gallery;
