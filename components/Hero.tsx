
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1445905595283-21f8ae8a33d2?auto=format&fit=crop&q=80&w=2000" 
          alt="Peaceful Landscape" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-stone-950/40"></div>
      </div>

      <div className="relative container mx-auto px-6 text-center text-white">
        <span className="inline-block text-amber-400 font-semibold tracking-[0.2em] uppercase text-sm mb-4 animate-fade-in">
          O CHOQUE DA FÉ.
        </span>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif leading-tight mb-8">
          Aprofunde sua intimidade com o <span className="text-amber-50">Pai</span> todos os dias.
        </h1>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-stone-200 mb-10 leading-relaxed">
          Se você busca uma rotina de oração mais constante e profunda, nossos artigos foram pensados para ser o suporte que faltava no seu momento com Deus.
        </p>
        <div className="flex justify-center items-center">
          <a 
            href="https://www.ggcheckout.com/checkout/v2/YAqXXuLdf2bbmQ7cIO7C" 
            target="_blank"
            rel="noopener noreferrer"
            className="bg-amber-600 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-amber-700 hover:scale-105 transition-all shadow-2xl shadow-amber-600/30 w-full sm:w-auto text-center"
          >
            Conhecer Produtos de Oração
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
