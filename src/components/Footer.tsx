import React from 'react';
import { Facebook, Instagram, Twitter, Youtube, Radio, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-jp-dark text-white pt-20 pb-32">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <img 
                src="https://i.postimg.cc/mgP7WGfK/avatar-itapeva-rgb-500x500.png" 
                alt="Jovem Pan Itapeva 91.7" 
                className="h-16 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              A rádio que vira notícia. Líder em audiência no sudoeste paulista, levando informação e entretenimento com o DNA Jovem Pan.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-jp-gray hover:bg-jp-red transition-colors rounded-full">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-jp-gray hover:bg-jp-red transition-colors rounded-full">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-jp-gray hover:bg-jp-red transition-colors rounded-full">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-jp-gray hover:bg-jp-red transition-colors rounded-full">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-lg mb-6 border-l-4 border-jp-red pl-4">Navegação</h4>
            <ul className="space-y-4 text-sm font-bold uppercase tracking-widest text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Notícias</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Programação</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Podcasts</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Vídeos</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Anuncie</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg mb-6 border-l-4 border-jp-red pl-4">Contato</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-jp-red flex-shrink-0" />
                <span>Rua Dr. Pinheiro, 123 - Centro<br />Itapeva/SP - CEP 18400-000</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-jp-red flex-shrink-0" />
                <span>(15) 3522-0000</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-jp-red flex-shrink-0" />
                <span>contato@jovempanitapeva.com.br</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg mb-6 border-l-4 border-jp-red pl-4">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-4">Receba as principais notícias no seu e-mail.</p>
            <form className="space-y-2">
              <input 
                type="email" 
                placeholder="Seu e-mail" 
                className="w-full bg-jp-gray border-none focus:ring-2 focus:ring-jp-red text-white px-4 py-3 text-sm"
              />
              <button className="w-full bg-jp-red hover:bg-red-700 text-white font-black uppercase tracking-widest py-3 text-xs transition-colors">
                Inscrever
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-jp-gray flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-gray-500">
          <p>© 2026 Jovem Pan Itapeva. Todos os direitos reservados.</p>
          <p>Developed by <span className="text-jp-red">Senior Dev Team</span></p>
        </div>
      </div>
    </footer>
  );
}
