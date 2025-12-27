
import React, { useState } from 'react';

interface ContactProps {
  onBack?: () => void;
}

const Contact: React.FC<ContactProps> = ({ onBack }) => {
  const [formState, setFormState] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('sending');
    setTimeout(() => {
      setFormState('sent');
    }, 1500);
  };

  return (
    <section className="min-h-screen bg-[#FDFBF7]">
      {/* Page Header */}
      <div className="bg-[#F5EBE0]/30 py-20 px-6 border-b border-[#F5EBE0]">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block px-4 py-1 bg-white rounded-full mb-6 luxury-shadow">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#8B5E34]">Namaste & Welcome</span>
          </div>
          <h1 className="text-5xl md:text-7xl serif text-[#4A3F35] mb-6">
            Connect with <br />
            <span className="italic">The Sugar Lush</span>
          </h1>
          <p className="text-[#6C584C] text-lg font-light max-w-2xl mx-auto leading-relaxed italic">
            Whether it's a bespoke wedding cake or a simple box of our signature macarons, every inquiry is handled with the same Indian warmth and professional precision.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-24 px-6 grid lg:grid-cols-2 gap-20">
        {/* Left Side: Information */}
        <div className="space-y-12">
          <div>
            <h2 className="text-3xl serif text-[#4A3F35] mb-8">Our Heritage Studio</h2>
            <div className="space-y-8">
              <div className="flex items-start space-x-6 group">
                <div className="w-14 h-14 rounded-2xl bg-[#F5EBE0] flex items-center justify-center text-[#8B5E34] transition-all duration-300 group-hover:bg-[#8B5E34] group-hover:text-white luxury-shadow flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-[#4A3F35] text-lg mb-1 tracking-tight">Visit Our Boutique</h4>
                  <p className="text-[#6C584C] leading-relaxed">
                    Arbour Road, Luxury District<br />
                    New Delhi, India 110001
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-6 group">
                <div className="w-14 h-14 rounded-2xl bg-[#F5EBE0] flex items-center justify-center text-[#8B5E34] transition-all duration-300 group-hover:bg-[#8B5E34] group-hover:text-white luxury-shadow flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-[#4A3F35] text-lg mb-1 tracking-tight">Direct Concierge</h4>
                  <p className="text-[#6C584C] leading-relaxed">
                    T: +91 11 2345 6789<br />
                    E: concierge@thesugarlush.in
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-6 group">
                <div className="w-14 h-14 rounded-2xl bg-[#F5EBE0] flex items-center justify-center text-[#8B5E34] transition-all duration-300 group-hover:bg-[#8B5E34] group-hover:text-white luxury-shadow flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-[#4A3F35] text-lg mb-1 tracking-tight">Baking Hours</h4>
                  <p className="text-[#6C584C] leading-relaxed">
                    Tue - Sun: 9:00 AM — 8:00 PM<br />
                    Closed on Mondays
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-10 rounded-[2rem] bg-[#8B5E34] text-white luxury-shadow relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="serif text-2xl mb-4">Bespoke Consultations</h3>
              <p className="font-light text-white/80 leading-relaxed mb-6">
                Planning a wedding or a milestone celebration? We offer private tasting sessions in our studio to help you design your perfect center-piece.
              </p>
              <button className="text-[10px] font-bold uppercase tracking-widest border-b border-white/40 pb-1 hover:border-white transition-all">
                Book a Tasting Session
              </button>
            </div>
            {/* Subtle decorative circle */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/5 rounded-full"></div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="bg-white p-10 md:p-16 rounded-[3rem] luxury-shadow border border-[#F5EBE0] h-fit">
          {formState === 'sent' ? (
            <div className="text-center py-20 animate-fade-in-up">
              <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-8 text-green-500">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-12 h-12">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                </svg>
              </div>
              <h3 className="text-3xl serif mb-4 text-[#4A3F35]">Dhanyavad!</h3>
              <p className="text-[#6C584C] font-light leading-relaxed mb-10">
                Your message has been received with warmth. We will review your inquiry and get back to you within 24 hours.
              </p>
              <button 
                onClick={() => setFormState('idle')}
                className="text-xs font-bold uppercase tracking-widest text-[#8B5E34] border-b border-[#8B5E34] pb-1 hover:text-[#6D4929] transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4A373]">First Name</label>
                  <input 
                    required
                    type="text" 
                    className="w-full bg-[#FDFBF7] border border-[#F5EBE0] rounded-2xl px-6 py-4 focus:ring-1 focus:ring-[#8B5E34] outline-none text-sm transition-all"
                    placeholder="E.g. Ananya"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4A373]">Last Name</label>
                  <input 
                    required
                    type="text" 
                    className="w-full bg-[#FDFBF7] border border-[#F5EBE0] rounded-2xl px-6 py-4 focus:ring-1 focus:ring-[#8B5E34] outline-none text-sm transition-all"
                    placeholder="E.g. Sharma"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4A373]">Email Address</label>
                <input 
                  required
                  type="email" 
                  className="w-full bg-[#FDFBF7] border border-[#F5EBE0] rounded-2xl px-6 py-4 focus:ring-1 focus:ring-[#8B5E34] outline-none text-sm transition-all"
                  placeholder="ananya@example.com"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4A373]">Occasion</label>
                <select className="w-full bg-[#FDFBF7] border border-[#F5EBE0] rounded-2xl px-6 py-4 focus:ring-1 focus:ring-[#8B5E34] outline-none text-sm transition-all appearance-none cursor-pointer">
                  <option>Bespoke Cake Inquiry</option>
                  <option>Wedding Patisserie Selection</option>
                  <option>Festival Gifting (Diwali/Holi)</option>
                  <option>Corporate Orders</option>
                  <option>Just Saying Hello</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4A373]">Your Message</label>
                <textarea 
                  required
                  rows={4}
                  className="w-full bg-[#FDFBF7] border border-[#F5EBE0] rounded-2xl px-6 py-4 focus:ring-1 focus:ring-[#8B5E34] outline-none text-sm resize-none transition-all"
                  placeholder="How can we make your celebration extraordinary?"
                ></textarea>
              </div>
              <button 
                type="submit"
                disabled={formState === 'sending'}
                className="w-full bg-[#8B5E34] text-white py-5 rounded-2xl font-bold uppercase tracking-[0.2em] text-xs hover:bg-[#6D4929] transition-all duration-500 luxury-shadow disabled:opacity-50 flex items-center justify-center gap-3"
              >
                {formState === 'sending' ? 'Connecting...' : 'Send Inquiry'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
