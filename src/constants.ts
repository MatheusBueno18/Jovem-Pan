import { NewsItem, Program, Podcast } from './types';

export const MOCK_NEWS: NewsItem[] = [
  {
    id: '1',
    title: 'Obras na Rodovia Francisco Alves Negrão avançam em Itapeva',
    category: 'Política Local',
    image: 'https://picsum.photos/seed/itapeva1/800/600',
    date: '29 Mar 2026',
    excerpt: 'As melhorias visam aumentar a segurança dos motoristas que transitam pela região sudoeste paulista.'
  },
  {
    id: '2',
    title: 'Festival de Inverno de Itapeva anuncia line-up completo',
    category: 'Entretenimento',
    image: 'https://picsum.photos/seed/itapeva2/800/600',
    date: '28 Mar 2026',
    excerpt: 'Grandes nomes da música nacional confirmaram presença no evento que acontece em Julho.'
  },
  {
    id: '3',
    title: 'Polícia Civil realiza operação contra tráfico na Vila Aparecida',
    category: 'Polícia',
    image: 'https://picsum.photos/seed/itapeva3/800/600',
    date: '28 Mar 2026',
    excerpt: 'A ação resultou na apreensão de entorpecentes e na detenção de três suspeitos.'
  },
  {
    id: '4',
    title: 'Itapeva FC vence clássico regional e assume liderança',
    category: 'Esportes',
    image: 'https://picsum.photos/seed/itapeva4/800/600',
    date: '27 Mar 2026',
    excerpt: 'Com gol nos acréscimos, o time da casa garantiu os três pontos e a ponta da tabela.'
  },
  {
    id: '5',
    title: 'Novas vagas de emprego são abertas no PAT de Itapeva',
    category: 'Política Local',
    image: 'https://picsum.photos/seed/itapeva5/800/600',
    date: '27 Mar 2026',
    excerpt: 'Oportunidades abrangem diversos setores, com destaque para a área de serviços e comércio.'
  },
  {
    id: '6',
    title: 'Exposição de arte local abre as portas no Centro Cultural',
    category: 'Entretenimento',
    image: 'https://picsum.photos/seed/itapeva6/800/600',
    date: '26 Mar 2026',
    excerpt: 'Artistas da região sudoeste paulista mostram seu talento em mostra gratuita até o fim do mês.'
  }
];

export const MOCK_PROGRAMS: Program[] = [
  {
    id: 'p1',
    name: 'Jornal da Manhã',
    time: '07:00 - 10:00',
    host: 'Equipe JP',
    image: 'https://picsum.photos/seed/radio1/400/400',
    isLive: true
  },
  {
    id: 'p2',
    name: 'Pânico',
    time: '12:00 - 14:00',
    host: 'Emílio Surita e Equipe',
    image: 'https://picsum.photos/seed/radio2/400/400'
  },
  {
    id: 'p3',
    name: 'Os Pingos nos Is',
    time: '18:00 - 20:00',
    host: 'Equipe de Jornalismo',
    image: 'https://picsum.photos/seed/radio3/400/400'
  },
  {
    id: 'p4',
    name: 'Missão Impossível',
    time: '20:00 - 22:00',
    host: 'Ligia Mendes e Bob Fernandez',
    image: 'https://picsum.photos/seed/radio4/400/400'
  }
];

export const MOCK_PODCASTS: Podcast[] = [
  {
    id: 'pod1',
    title: 'Entrevista com o Prefeito de Itapeva',
    duration: '45:20',
    image: 'https://picsum.photos/seed/pod1/400/300',
    date: '25 Mar 2026'
  },
  {
    id: 'pod2',
    title: 'Cortes do Pânico: O melhor da semana',
    duration: '15:10',
    image: 'https://picsum.photos/seed/pod2/400/300',
    date: '24 Mar 2026'
  },
  {
    id: 'pod3',
    title: 'Resumo Esportivo Sudoeste Paulista',
    duration: '30:45',
    image: 'https://picsum.photos/seed/pod3/400/300',
    date: '23 Mar 2026'
  },
  {
    id: 'pod4',
    title: 'Segurança Pública em Pauta',
    duration: '22:15',
    image: 'https://picsum.photos/seed/pod4/400/300',
    date: '22 Mar 2026'
  }
];
