
import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className={`transition-colors duration-300 ${isScrolled ? 'text-amber-600' : 'text-white'}`}>
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
              <path d="M21 12c-4 0-7 2-9 5-2-3-5-5-9-5 4 0 7-2 9-5 2 3 5 5 9 5z" />
            </svg>
          </div>
          <span className={`text-xl font-serif font-bold tracking-tight ${isScrolled ? 'text-stone-800' : 'text-white'}`}>Luz e Graça Ltda.</span>
        </div>
        
        <div className="flex items-center">
          {/* Botão removido anteriormente */}
        </div>
      </div>
    </header>
  );
};

export default Header;
