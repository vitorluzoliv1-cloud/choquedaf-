
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import DailyVerse from './components/DailyVerse';
import Features from './components/Features';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-stone-50">
      <Header />
      <main>
        <Hero />
        <Features />
        <DailyVerse />
      </main>
      <footer className="py-8 text-center text-stone-400 text-sm border-t border-stone-200 bg-stone-100">
        <p>© {new Date().getFullYear()} Luz e Graça Ltda. – Todos os direitos reservados.</p>
      </footer>
    </div>
  );
};

export default App;
