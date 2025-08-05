import React from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InteractivePanel } from './components/InteractivePanel';
import { Footer } from './components/Footer';
import { ParticleBackground } from './components/ParticleBackground';
import { CursorTrail } from './components/CursorTrail';
import { CursorTracker } from './components/CursorTracker';

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <div className="min-h-screen bg-gradient-to-br from-pearl to-soft-blush relative overflow-hidden">
          {/* Background gradient overlay - REMOVED */}
          {/* <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-slate-900/60 to-black/40"></div> */}
          
          {/* Particle animation background - DISABLED */}
          {/* <ParticleBackground /> */}
          
          {/* Cursor trail effect */}
          <CursorTrail />
          
          {/* Cursor position tracker */}
          <CursorTracker />
          
          {/* Main content */}
          <div className="relative z-10">
            <Header />
            <Hero />
            <InteractivePanel />
            <Footer />
          </div>
        </div>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;