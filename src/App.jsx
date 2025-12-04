import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from './utils/firebase';

// Import Layouts and Pages
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';

// Import Components
import AuthModal from './components/common/AuthModal';

// Import Hooks
import useTransparentImage from './hooks/useTransparentImage';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [user, setUser] = useState(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [currentView, setCurrentView] = useState('landing');
   
  // FILE PATHS (Ensure these files exist in your public folder)
  const originalLogoPath = "/logo.png";
  const faviconPath = "/favicon.png";
  const profilePhotoPath = "/profile.png";

  const transparentLogo = useTransparentImage(originalLogoPath);
  const displayLogo = transparentLogo || originalLogoPath;

  useEffect(() => {
    // Scroll Handler
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);

    // Favicon Logic
    const updateFavicon = () => {
      let link = document.querySelector("link[rel~='icon']");
      if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.head.appendChild(link);
      }
      link.href = `${faviconPath}?v=${new Date().getTime()}`;
      link.type = "image/png"; 
    };
    updateFavicon();
    document.title = "HSB Accounting & Advisory";

    // Firebase Auth Listener
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        // Optional: Auto-redirect logic could go here
        // setCurrentView('dashboard'); 
      } else {
        setCurrentView('landing');
      }
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      unsubscribe();
    };
  }, [faviconPath]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setCurrentView('landing');
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  return (
    <MainLayout
      isScrolled={isScrolled}
      scrollToSection={scrollToSection}
      displayLogo={displayLogo}
      onLoginClick={() => setIsAuthModalOpen(true)}
      user={user}
      currentView={currentView}
      onViewChange={setCurrentView}
    >
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        onSuccess={() => setCurrentView('dashboard')}
      />

      {currentView === 'landing' ? (
        <Home scrollToSection={scrollToSection} profilePhotoPath={profilePhotoPath} />
      ) : (
        <Dashboard user={user} onLogout={handleLogout} />
      )}
    </MainLayout>
  );
}