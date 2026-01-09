
import React from 'react';

const Features: React.FC = () => {
  const activities = [
    {
      title: 'Cultos & Celebrações',
      description: 'Momentos de comunhão e adoração para fortalecer sua jornada espiritual.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 21l-8-18h16l-8 18z" />
        </svg>
      )
    },
    {
      title: 'Grupos de Estudo',
      description: 'Aprofunde-se nas escrituras em nossos grupos pequenos semanais.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      )
    },
    {
      title: 'Ação Social',
      description: 'Programas de auxílio a famílias carentes e projetos comunitários.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      )
    }
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-amber-600 font-semibold tracking-wider uppercase text-sm mb-4 block">Nossa Vivência</span>
            <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-8">Vivendo o Amor e a Fé em Comunidade</h2>
            <p className="text-stone-600 text-lg leading-relaxed mb-8">
              A fé se vive nos detalhes. Mais do que sentir, é sobre cercar sua rotina de lembretes do amor de Deus. Criamos cada peça para ser um suporte na sua caminhada diária e um refúgio de paz em meio ao caos. Encontre aqui o que falta para o seu momento com o Pai.
            </p>
            <div className="space-y-6">
              {activities.map((activity, idx) => (
                <div key={idx} className="flex gap-6 group">
                  <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-600 group-hover:bg-amber-600 group-hover:text-white transition-all">
                    {activity.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-stone-800 mb-2">{activity.title}</h3>
                    <p className="text-stone-600">{activity.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
             <div className="grid grid-cols-2 gap-4">
                <img 
                  src="https://images.unsplash.com/photo-1544427920-c49ccfb85579?auto=format&fit=crop&q=80&w=800" 
                  alt="Community" 
                  className="rounded-3xl w-full h-64 object-cover mt-8"
                />
                <img 
                  src="https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&q=80&w=800" 
                  alt="Prayer" 
                  className="rounded-3xl w-full h-80 object-cover"
                />
             </div>
             <div className="absolute -bottom-6 -left-6 bg-amber-600 text-white p-8 rounded-3xl hidden md:block">
                <p className="text-4xl font-serif mb-1">20+</p>
                <p className="text-sm opacity-80 uppercase tracking-widest font-semibold">Anos de Missão</p>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
