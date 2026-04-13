export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  category: 'Internacional' | 'Nacional' | 'Escuela' | 'Torneos' | 'Historia';
  date: string;
  image: string;
  slug: string;
}

export const newsItems: NewsItem[] = [
  {
    id: 'n1',
    title: 'Domínguez lidera el Capablanca Memorial 2025',
    excerpt: 'El Gran Maestro cubano Lenier Domínguez se mantiene en la cima del tablero tras cinco rondas del torneo más importante de Cuba.',
    category: 'Internacional',
    date: '2025-04-12',
    image: '/news-1.jpg',
    slug: 'dominguez-lidera-capablanca-2025',
  },
  {
    id: 'n2',
    title: 'Nueva generación: 3 nuevos Maestros FIDE',
    excerpt: 'La Federación Cubana de Ajedrez celebró la obtención de tres nuevos títulos de Maestro FIDE por parte de jóvenes promesas.',
    category: 'Nacional',
    date: '2025-04-08',
    image: '/news-2.jpg',
    slug: 'tres-nuevos-maestros-fide',
  },
  {
    id: 'n3',
    title: 'Ajedrez en las escuelas: 150 mil estudiantes inscritos',
    excerpt: 'El programa nacional de ajedrez educativo alcanza un nuevo récord de participación en todas las provincias del país.',
    category: 'Escuela',
    date: '2025-04-02',
    image: '/news-3.jpg',
    slug: 'ajedrez-escuelas-150-mil',
  },
];

export const getCategoryBadgeClass = (category: string): string => {
  switch (category) {
    case 'Internacional':
      return 'bg-capablanca-gold/20 text-capablanca-gold border border-capablanca-gold/40';
    case 'Nacional':
      return 'bg-cuban-blue/20 text-cuban-blue border border-cuban-blue/40';
    case 'Escuela':
      return 'bg-green-600/20 text-green-700 border border-green-600/40';
    case 'Torneos':
      return 'bg-purple-600/20 text-purple-700 border border-purple-600/40';
    case 'Historia':
      return 'bg-amber-700/20 text-amber-800 border border-amber-700/40';
    default:
      return 'bg-text-secondary/10 text-text-secondary border border-text-secondary/30';
  }
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  const options: Intl.DateTimeFormatOptions = { 
    day: 'numeric', 
    month: 'short', 
    year: 'numeric' 
  };
  return date.toLocaleDateString('es-ES', options);
};
