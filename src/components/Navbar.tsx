import React from 'react';
import { Menu, Search, Radio } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="bg-jp-dark text-white sticky top-0 z-50 border-b border-jp-red/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-4">
            <a href="/" className="flex items-center">
              <img 
                src="https://i.postimg.cc/mgP7WGfK/avatar-itapeva-rgb-500x500.png" 
                alt="Jovem Pan Itapeva 91.7" 
                className="h-14 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </a>
          </div>
          
          <div className="hidden md:block">
            <div className="flex items-baseline space-x-8 uppercase font-bold text-sm tracking-widest">
              <a href="#" className="hover:text-jp-red transition-colors">Notícias</a>
              <a href="#" className="hover:text-jp-red transition-colors">Programação</a>
              <a href="#" className="hover:text-jp-red transition-colors">Podcasts</a>
              <a href="#" className="hover:text-jp-red transition-colors">Vídeos</a>
              <a href="#" className="hover:text-jp-red transition-colors">Contato</a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-jp-gray rounded-full transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="md:hidden p-2 hover:bg-jp-gray rounded-full transition-colors">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
