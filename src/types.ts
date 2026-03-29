export interface NewsItem {
  id: string;
  title: string;
  category: 'Entretenimento' | 'Esportes' | 'Polícia' | 'Política Local' | 'Geral';
  image: string;
  date: string;
  excerpt: string;
}

export interface Program {
  id: string;
  name: string;
  time: string;
  host: string;
  image: string;
  isLive?: boolean;
}

export interface Podcast {
  id: string;
  title: string;
  duration: string;
  image: string;
  date: string;
}
