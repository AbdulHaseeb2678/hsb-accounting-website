import React, { useState } from 'react';
import { ShieldCheck, LogIn, Menu, X } from 'lucide-react';

export default function Navbar({ isScrolled, scrollToSection, displayLogo, onLoginClick, user, currentView, onViewChange }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleNavClick = (sectionId) => {
    if (currentView === 'dashboard') {
      onViewChange('landing');
      setTimeout(() => scrollToSection(sectionId), 100);
    } else {
      scrollToSection(sectionId);
    }
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled || currentView === 'dashboard' ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNavClick('hero')}>
          <div className="flex items-center gap-3">
             <div className="relative flex items-center justify-center h-16 w-auto"> 
                {!imgError ? (
                   <img 
                     src={displayLogo}
                     alt="HSB Logo" 
                     className="h-full w-auto object-contain"
                     onError={() => setImgError(true)}
                   />
                ) : (
                   <ShieldCheck className={`h-12 w-12 ${isScrolled || currentView === 'dashboard' ? 'text-sky-600' : 'text-sky-500'}`} />
                )}
             </div>

             <div className="flex flex-col">
                <span className={`text-2xl font-bold leading-none ${isScrolled || currentView === 'dashboard' ? 'text-slate-800' : 'text-slate-900'}`}>HSB</span>
                <span className={`text-[0.65rem] font-medium tracking-wider uppercase ${isScrolled || currentView === 'dashboard' ? 'text-slate-600' : 'text-slate-700'}`}>Accounting & Advisory</span>
             </div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-6">
          {['Services', 'About', 'Why Us', 'FAQ'].map((item) => (
            <button 
              key={item}
              onClick={() => handleNavClick(item.toLowerCase().replace(' ', '-'))}
              className={`text-sm font-medium hover:text-sky-600 transition-colors ${isScrolled || currentView === 'dashboard' ? 'text-slate-600' : 'text-slate-700'}`}
            >
              {item}
            </button>
          ))}
          
          <div className="flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-4">
                 <button 
                   onClick={() => onViewChange(currentView === 'dashboard' ? 'landing' : 'dashboard')}
                   className="px-4 py-2 text-sm font-semibold text-sky-700 bg-sky-50 rounded-lg hover:bg-sky-100 transition-colors"
                 >
                   {currentView === 'dashboard' ? 'Home' : 'Dashboard'}
                 </button>

                 <div className="flex items-center gap-4 border-l border-slate-200 pl-4">
                    <div className="flex items-center gap-2">
                      {user.photoURL ? (
                        <img src={user.photoURL} alt={user.displayName} className="w-8 h-8 rounded-full border border-slate-200" />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-sky-100 flex items-center justify-center text-sky-700 font-bold text-xs">
                          {user.email ? user.email[0].toUpperCase() : 'U'}
                        </div>
                      )}
                      <span className={`text-sm font-medium hidden lg:block ${isScrolled || currentView === 'dashboard' ? 'text-slate-700' : 'text-slate-800'}`}>
                        {user.displayName?.split(' ')[0] || 'Account'}
                      </span>
                    </div>
                 </div>
              </div>
            ) : (
              <button 
                onClick={onLoginClick}
                className="group flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm transition-all duration-300 
                bg-sky-50 text-sky-700 hover:bg-sky-100 border border-sky-200 hover:border-sky-300 hover:shadow-md"
              >
                <LogIn size={18} className="transition-transform group-hover:translate-x-0.5" /> 
                <span>Login</span>
              </button>
            )}

            <button 
              onClick={() => handleNavClick('contact')}
              className="bg-sky-600 hover:bg-sky-700 text-white px-6 py-2.5 rounded-full font-medium transition-all transform hover:scale-105 shadow-lg shadow-sky-200 hover:shadow-sky-300"
            >
              Book a Call
            </button>
          </div>
        </div>

        <button 
          className="md:hidden text-slate-700"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 py-4 px-6 flex flex-col space-y-4">
          {user && (
            <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
               <div className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center text-sky-700 font-bold">
                 {user.email ? user.email[0].toUpperCase() : 'U'}
               </div>
               <div className="flex flex-col">
                 <span className="font-bold text-slate-900">{user.email}</span>
               </div>
            </div>
          )}

          {['Services', 'About', 'Why Us', 'FAQ'].map((item) => (
            <button 
              key={item}
              onClick={() => {
                handleNavClick(item.toLowerCase().replace(' ', '-'));
                setIsMobileMenuOpen(false);
              }}
              className="text-left text-slate-600 font-medium py-2 border-b border-gray-50"
            >
              {item}
            </button>
          ))}

          {!user && (
            <button 
              onClick={() => {
                onLoginClick();
                setIsMobileMenuOpen(false);
              }}
              className="text-left text-sky-600 font-bold py-2 flex items-center gap-2"
            >
              <LogIn size={18} /> Sign In / Sign Up
            </button>
          )}

          {user && (
             <button 
                onClick={() => {
                  onViewChange(currentView === 'dashboard' ? 'landing' : 'dashboard');
                  setIsMobileMenuOpen(false);
                }}
                className="text-left text-sky-700 font-bold py-2"
             >
                {currentView === 'dashboard' ? 'Go to Home' : 'Go to Dashboard'}
             </button>
          )}

          <button 
            onClick={() => {
              handleNavClick('contact');
              setIsMobileMenuOpen(false);
            }}
            className="bg-sky-600 text-white py-3 rounded-lg font-bold text-center mt-2"
          >
            Book a Consultation
          </button>
        </div>
      )}
    </nav>
  );
}