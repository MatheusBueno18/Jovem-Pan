import React, { useState } from 'react';
import { MOCK_NEWS } from '../constants';
import { ArrowRight } from 'lucide-react';

const CATEGORIES = ['Tudo', 'Entretenimento', 'Esportes', 'Polícia', 'Política Local'];

export default function NewsFeed() {
  const [activeCategory, setActiveCategory] = useState('Tudo');

  const filteredNews = activeCategory === 'Tudo' 
    ? MOCK_NEWS 
    : MOCK_NEWS.filter(item => item.category === activeCategory);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl mb-2 text-jp-dark">Últimas Notícias</h2>
            <p className="text-jp-red font-bold tracking-widest uppercase text-sm">Informação com credibilidade</p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-xs font-black uppercase tracking-widest transition-all ${
                  activeCategory === cat 
                    ? 'bg-jp-red text-white' 
                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredNews.map((news) => (
            <article key={news.id} className="group cursor-pointer fade-in">
              <div className="relative aspect-[16/10] overflow-hidden mb-6 bg-gray-100">
                <img 
                  src={news.image} 
                  alt={news.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-jp-red text-white text-[10px] font-black px-2 py-1 uppercase tracking-widest">
                    {news.category}
                  </span>
                </div>
              </div>
              
              <div className="space-y-3">
                <span className="text-gray-400 text-xs font-bold uppercase tracking-widest">
                  {news.date}
                </span>
                <h3 className="text-2xl text-jp-dark leading-tight group-hover:text-jp-red transition-colors">
                  {news.title}
                </h3>
                <p className="text-gray-600 line-clamp-2 text-sm leading-relaxed">
                  {news.excerpt}
                </p>
                <div className="pt-2">
                  <span className="inline-flex items-center gap-2 text-jp-red font-black text-xs uppercase tracking-widest group-hover:gap-4 transition-all">
                    Ler mais <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <button className="border-2 border-jp-dark hover:bg-jp-dark hover:text-white px-10 py-4 font-black uppercase tracking-tighter transition-all">
            Carregar mais notícias
          </button>
        </div>
      </div>
    </section>
  );
}
