import React from 'react';
import Navbar from '../components/navbar/Navbar';
import Footer from '../components/footer/Footer';
import WhatsAppButton from '../components/common/WhatsAppButton';

export default function MainLayout({ children, isScrolled, scrollToSection, displayLogo, onLoginClick, user, currentView, onViewChange }) {
  return (
    <div className="font-sans text-slate-800 bg-slate-50 min-h-screen selection:bg-sky-200 selection:text-sky-900 relative">
      <Navbar 
        isScrolled={isScrolled} 
        scrollToSection={scrollToSection} 
        displayLogo={displayLogo} 
        onLoginClick={onLoginClick}
        user={user}
        currentView={currentView}
        onViewChange={onViewChange}
      />
      
      <main>
        {children}
      </main>

      <WhatsAppButton />
      
      {/* Only show Footer if we are on the landing page */}
      {currentView === 'landing' && <Footer />}
    </div>
  );
}