
import React, { useState } from 'react';

const PrayerRequest: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="prayer" className="py-24 bg-stone-900 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-amber-600/10 skew-x-12 transform translate-x-20"></div>
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif mb-6 italic">Podemos orar <br />por você?</h2>
              <p className="text-stone-400 text-lg mb-8 leading-relaxed">
                A oração tem o poder de transformar vidas. Deixe seu pedido e nossos intercessores estarão clamando por você esta semana.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-stone-300">
                  <div className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center">
                    <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>Sigilo Absoluto</span>
                </div>
                <div className="flex items-center gap-4 text-stone-300">
                  <div className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center">
                    <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>Equipe de Intercessão 24h</span>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-lg p-8 md:p-10 rounded-3xl border border-white/10 shadow-2xl">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-serif mb-2">Pedido Recebido</h3>
                  <p className="text-stone-400">Deus abençoe sua vida. Estaremos em oração.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-stone-300 mb-2">Nome Completo</label>
                    <input 
                      type="text" 
                      required
                      className="w-full bg-stone-800/50 border border-stone-700 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-600 transition-colors"
                      placeholder="Como podemos te chamar?"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-300 mb-2">Seu Pedido</label>
                    <textarea 
                      required
                      rows={4}
                      className="w-full bg-stone-800/50 border border-stone-700 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-600 transition-colors"
                      placeholder="Escreva aqui seu clamor..."
                    ></textarea>
                  </div>
                  <button className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-amber-600/20">
                    Enviar para Oração
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrayerRequest;
