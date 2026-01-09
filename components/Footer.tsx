
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-stone-50 pt-24 pb-12 border-t border-stone-200">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="text-amber-600">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M21 12c-4 0-7 2-9 5-2-3-5-5-9-5 4 0 7-2 9-5 2 3 5 5 9 5z" />
                </svg>
              </div>
              <span className="text-xl font-serif font-bold tracking-tight text-stone-900">Luz e Graça Ltda.</span>
            </div>
            <p className="text-stone-500 mb-6">Levando aprofundamento espiritual e suporte para sua jornada diária com o Pai.</p>
            <div className="flex gap-4">
               {/* Icon Placeholders */}
               {[1,2,3,4].map(i => (
                 <a key={i} href="#" className="w-10 h-10 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 hover:bg-amber-600 hover:text-white transition-all">
                    <span className="sr-only">Social</span>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg>
                 </a>
               ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-stone-900 mb-6">Links Rápidos</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="text-stone-500 hover:text-amber-600 transition-colors">Início</a></li>
              <li><a href="#about" className="text-stone-500 hover:text-amber-600 transition-colors">Sobre Nós</a></li>
              <li><a href="#reflection" className="text-stone-500 hover:text-amber-600 transition-colors">Reflexão Diária</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-stone-900 mb-6">Nossas Reuniões</h4>
            <ul className="space-y-4 text-stone-500">
              <li><strong className="text-stone-700">Domingos:</strong> 10:00 e 19:00</li>
              <li><strong className="text-stone-700">Quartas:</strong> 20:00 (Estudo Bíblico)</li>
              <li><strong className="text-stone-700">Sextas:</strong> 19:30 (Jovens)</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-stone-900 mb-6">Localização</h4>
            <p className="text-stone-500 mb-4 leading-relaxed">
              Avenida da Graça, 777<br />
              Bairro Central, São Paulo - SP<br />
              CEP: 01000-000
            </p>
            <p className="text-stone-500">contato@luzegraca.com.br</p>
          </div>
        </div>

        <div className="border-t border-stone-200 pt-8 text-center text-stone-400 text-sm">
          <p>© {new Date().getFullYear()} Luz e Graça Ltda. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
