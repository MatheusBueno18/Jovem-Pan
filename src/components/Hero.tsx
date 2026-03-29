import React from 'react';
import { ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { MOCK_NEWS } from '../constants';

export default function Hero() {
  const featured = MOCK_NEWS[0];

  return (
    <section className="relative h-[70vh] min-h-[500px] w-full overflow-hidden bg-jp-dark">
      <div className="absolute inset-0">
        <img 
          src={featured.image} 
          alt={featured.title}
          className="w-full h-full object-cover opacity-60"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-jp-dark via-jp-dark/40 to-transparent"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 h-full flex flex-col justify-end pb-24 md:pb-32">
        <div className="max-w-3xl fade-in">
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-jp-red text-white text-xs font-black px-3 py-1 uppercase tracking-widest">
              {featured.category}
            </span>
            <span className="text-gray-300 text-xs flex items-center gap-1">
              <Clock className="w-3 h-3" /> {featured.date}
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl text-white mb-6 leading-[0.9] tracking-tighter">
            {featured.title}
          </h1>
          
          <p className="text-gray-300 text-lg md:text-xl mb-8 line-clamp-2 font-medium">
            {featured.excerpt}
          </p>

          <button className="bg-white text-jp-dark hover:bg-jp-red hover:text-white px-8 py-4 font-black uppercase tracking-tighter transition-all transform hover:-translate-y-1 active:translate-y-0">
            Leia a matéria completa
          </button>
        </div>
      </div>

      <div className="absolute bottom-10 right-4 md:right-8 flex gap-2">
        <button className="p-3 border border-white/20 hover:bg-white/10 text-white transition-colors">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button className="p-3 border border-white/20 hover:bg-white/10 text-white transition-colors">
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </section>
  );
}
