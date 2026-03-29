import React from 'react';
import { MOCK_PODCASTS } from '../constants';
import { PlayCircle, Mic2, ArrowUpRight } from 'lucide-react';

export default function Podcasts() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-end justify-between mb-12 border-b border-gray-200 pb-6">
          <div>
            <h2 className="text-3xl md:text-5xl mb-2 text-jp-dark">Podcasts & Vídeos</h2>
            <p className="text-jp-red font-bold tracking-widest uppercase text-sm">Conteúdo on-demand</p>
          </div>
          <button className="hidden md:flex items-center gap-2 text-sm font-bold hover:text-jp-red transition-colors uppercase tracking-widest text-jp-dark">
            <Mic2 className="w-4 h-4" /> Ver todos os episódios
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {MOCK_PODCASTS.map((pod) => (
            <div key={pod.id} className="group cursor-pointer">
              <div className="relative aspect-video overflow-hidden rounded-xl mb-4 bg-jp-dark shadow-lg">
                <img 
                  src={pod.image} 
                  alt={pod.title}
                  className="w-full h-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-110 group-hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <PlayCircle className="w-16 h-16 text-white fill-jp-red/80" />
                </div>
                <div className="absolute bottom-3 right-3">
                  <span className="bg-jp-dark/80 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-1 rounded">
                    {pod.duration}
                  </span>
                </div>
              </div>
              
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-jp-red text-[10px] font-black uppercase tracking-widest">Podcast</span>
                  <span className="text-gray-400 text-[10px]">{pod.date}</span>
                </div>
                <h3 className="text-lg text-jp-dark leading-tight group-hover:text-jp-red transition-colors flex items-start justify-between gap-2">
                  {pod.title}
                  <ArrowUpRight className="w-4 h-4 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-all" />
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
