import React from 'react';
import { MOCK_PROGRAMS } from '../constants';
import { Calendar, Clock } from 'lucide-react';

export default function ProgrammingGrid() {
  return (
    <section className="py-20 bg-jp-dark text-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-end justify-between mb-12 border-b border-jp-gray pb-6">
          <div>
            <h2 className="text-3xl md:text-5xl mb-2">Programação</h2>
            <p className="text-jp-red font-bold tracking-widest uppercase text-sm">O que rola na 91.7 FM</p>
          </div>
          <button className="hidden md:flex items-center gap-2 text-sm font-bold hover:text-jp-red transition-colors uppercase tracking-widest">
            <Calendar className="w-4 h-4" /> Ver grade completa
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOCK_PROGRAMS.map((program) => (
            <div 
              key={program.id} 
              className={`group relative overflow-hidden rounded-lg transition-all duration-500 hover:-translate-y-2 ${program.isLive ? 'ring-2 ring-jp-red' : 'bg-jp-gray'}`}
            >
              <div className="aspect-square overflow-hidden">
                <img 
                  src={program.image} 
                  alt={program.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-jp-dark via-transparent to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6">
                {program.isLive && (
                  <span className="inline-block bg-jp-red text-[10px] font-black px-2 py-0.5 rounded-sm mb-2 pulsing-live">
                    NO AR AGORA
                  </span>
                )}
                <h3 className="text-xl mb-1 leading-tight">{program.name}</h3>
                <p className="text-gray-400 text-xs font-bold uppercase tracking-widest flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {program.time}
                </p>
                <p className="text-jp-red text-xs mt-2 font-medium">{program.host}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
