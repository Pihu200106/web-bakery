
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIConcierge from './components/AIConcierge';

type View = 'home' | 'contact' | 'menu' | 'about';

const App: React.FC = () => {
  const [view, setView] = useState<View>('home');

  // Scroll to top when switching views
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  const navigateTo = (newView: View) => {
    setView(newView);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onNavigate={navigateTo} currentView={view} />
      
      <main className="flex-grow">
        {view === 'home' && (
          <div className="animate-fade-in">
            <Hero onContactClick={() => navigateTo('contact')} />
            <About isSection={true} />
            <Menu isSection={true} />
            <Gallery />
          </div>
        )}
        {view === 'about' && (
          <div className="animate-fade-in pt-20">
            <About isSection={false} />
          </div>
        )}
        {view === 'menu' && (
          <div className="animate-fade-in pt-20">
            <Menu isSection={false} />
          </div>
        )}
        {view === 'contact' && (
          <div className="animate-fade-in pt-20">
            <Contact onBack={() => navigateTo('home')} />
          </div>
        )}
      </main>

      <Footer onNavigate={navigateTo} />
      <AIConcierge />
    </div>
  );
};

export default App;
