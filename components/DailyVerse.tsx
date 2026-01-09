
import React, { useState, useEffect } from 'react';
import { getDailyReflection } from '../services/geminiService';
import { DailyReflection } from '../types';

const DailyVerse: React.FC = () => {
  const [reflection, setReflection] = useState<DailyReflection | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTheme, setActiveTheme] = useState('Paz');

  const themes = ['Paz', 'Amor', 'Força', 'Esperança', 'Gratidão'];

  const fetchReflection = async (theme: string) => {
    setLoading(true);
    try {
      const data = await getDailyReflection(theme);
      setReflection(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReflection(activeTheme);
  }, []);

  const handleThemeChange = (theme: string) => {
    setActiveTheme(theme);
    fetchReflection(theme);
  };

  return (
    <section id="reflection" className="py-24 bg-stone-100">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-stone-800 mb-4">Reflexão Inspirada</h2>
          <p className="text-stone-600 max-w-xl mx-auto">Escolha um tema e receba uma palavra de conforto gerada especialmente para este momento.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {themes.map((theme) => (
            <button
              key={theme}
              onClick={() => handleThemeChange(theme)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                activeTheme === theme
                  ? 'bg-amber-600 text-white shadow-lg'
                  : 'bg-white text-stone-600 hover:bg-stone-200'
              }`}
            >
              {theme}
            </button>
          ))}
        </div>

        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden min-h-[400px] flex flex-col md:flex-row">
          <div className="md:w-1/3 bg-stone-900 p-12 flex flex-col justify-center text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 text-stone-700/50">
               <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21L14.017 18C14.017 16.8954 13.1216 16 12.017 16C10.9124 16 10.017 16.8954 10.017 18L10.017 21H14.017ZM14.017 21H18.017C19.1216 21 20.017 20.1046 20.017 19V5C20.017 3.89543 19.1216 3 18.017 3H5.98291C4.87834 3 3.98291 3.89543 3.98291 5V19C3.98291 20.1046 4.87834 21 5.98291 21H10.017V21Z" opacity="0.1"/>
               </svg>
            </div>
            {loading ? (
              <div className="animate-pulse space-y-4">
                <div className="h-4 bg-stone-700 rounded w-3/4"></div>
                <div className="h-4 bg-stone-700 rounded w-1/2"></div>
              </div>
            ) : (
              <>
                <blockquote className="text-xl md:text-2xl font-serif italic mb-6 leading-relaxed">
                  "{reflection?.verse}"
                </blockquote>
                <cite className="text-amber-400 font-bold not-italic">
                  — {reflection?.reference}
                </cite>
              </>
            )}
          </div>
          <div className="md:w-2/3 p-12 bg-white flex flex-col justify-center">
            {loading ? (
              <div className="animate-pulse space-y-4">
                <div className="h-4 bg-stone-200 rounded"></div>
                <div className="h-4 bg-stone-200 rounded"></div>
                <div className="h-4 bg-stone-200 rounded w-5/6"></div>
              </div>
            ) : (
              <div className="text-stone-700 leading-relaxed space-y-4">
                <p className="whitespace-pre-wrap">{reflection?.reflection}</p>
                <div className="pt-6">
                  <button className="text-amber-600 font-bold flex items-center gap-2 hover:translate-x-1 transition-transform">
                    Compartilhar esta reflexão
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
                    </svg>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DailyVerse;
