export interface Tournament {
  id: string;
  name: string;
  location: string;
  startDate: string;
  endDate: string;
  category: 'Élite' | 'Nacional' | 'Abierto' | 'Juvenil' | 'Femenino' | 'Regional';
  status: 'próximo' | 'en_curso' | 'finalizado' | 'inscripción_abierta';
  system: string;
  rounds: number;
  arbiter?: string;
  description?: string;
  registeredPlayers?: number;
  maxPlayers?: number;
}

export const upcomingTournaments: Tournament[] = [
  {
    id: 't1',
    name: 'Memorial Capablanca 2025',
    location: 'La Habana',
    startDate: '2025-04-18',
    endDate: '2025-04-25',
    category: 'Élite',
    status: 'próximo',
    system: 'Suizo a 9 rondas',
    rounds: 9,
    arbiter: 'IA Walter Arencibia',
    description: 'El torneo internacional más importante de Cuba, en homenaje al Campeón Mundial José Raúl Capablanca.',
    registeredPlayers: 86,
    maxPlayers: 100,
  },
  {
    id: 't2',
    name: 'Campeonato Nacional por Equipos',
    location: 'Santiago de Cuba',
    startDate: '2025-05-02',
    endDate: '2025-05-06',
    category: 'Nacional',
    status: 'próximo',
    system: 'Todos contra todos',
    rounds: 7,
    arbiter: 'NA Julio César González',
    description: 'La máxima competencia por equipos del país.',
    registeredPlayers: 16,
    maxPlayers: 16,
  },
  {
    id: 't3',
    name: 'Open de Pinar del Río',
    location: 'Pinar del Río',
    startDate: '2025-05-15',
    endDate: '2025-05-18',
    category: 'Abierto',
    status: 'inscripción_abierta',
    system: 'Suizo a 7 rondas',
    rounds: 7,
    arbiter: 'NA Roberto Díaz',
    description: 'Torneo abierto para todos los niveles.',
    registeredPlayers: 45,
    maxPlayers: 80,
  },
  {
    id: 't4',
    name: 'Campeonato Nacional Juvenil',
    location: 'Camagüey',
    startDate: '2025-05-22',
    endDate: '2025-05-28',
    category: 'Juvenil',
    status: 'próximo',
    system: 'Suizo a 9 rondas',
    rounds: 9,
    arbiter: 'NA María Elena González',
    description: 'Para jugadores menores de 20 años.',
    registeredPlayers: 62,
    maxPlayers: 80,
  },
  {
    id: 't5',
    name: 'Campeonato Nacional Femenino',
    location: 'Holguín',
    startDate: '2025-06-05',
    endDate: '2025-06-12',
    category: 'Femenino',
    status: 'próximo',
    system: 'Todos contra todos',
    rounds: 11,
    arbiter: 'IA Nieves García',
    description: 'La máxima competencia femenina del país.',
    registeredPlayers: 14,
    maxPlayers: 16,
  },
];

export const liveTournaments: Tournament[] = [
  {
    id: 'live1',
    name: 'Liga Nacional 2025 - Ronda 6',
    location: 'Múltiples sedes',
    startDate: '2025-04-10',
    endDate: '2025-04-10',
    category: 'Nacional',
    status: 'en_curso',
    system: 'Suizo',
    rounds: 11,
    arbiter: 'IA Walter Arencibia',
    registeredPlayers: 120,
  },
];

export const getCategoryBadgeClass = (category: string): string => {
  switch (category) {
    case 'Élite':
      return 'bg-capablanca-gold/20 text-capablanca-gold border border-capablanca-gold/40';
    case 'Nacional':
      return 'bg-cuban-blue/20 text-cuban-blue border border-cuban-blue/40';
    case 'Abierto':
      return 'bg-green-600/20 text-green-700 border border-green-600/40';
    case 'Juvenil':
      return 'bg-purple-600/20 text-purple-700 border border-purple-600/40';
    case 'Femenino':
      return 'bg-pink-600/20 text-pink-700 border border-pink-600/40';
    default:
      return 'bg-text-secondary/10 text-text-secondary border border-text-secondary/30';
  }
};

export const getStatusBadgeClass = (status: string): string => {
  switch (status) {
    case 'en_curso':
      return 'bg-cuban-red text-white animate-pulse';
    case 'inscripción_abierta':
      return 'bg-green-600 text-white';
    case 'próximo':
      return 'bg-cuban-blue text-white';
    case 'finalizado':
      return 'bg-text-secondary text-white';
    default:
      return 'bg-text-secondary text-white';
  }
};

export const getStatusLabel = (status: string): string => {
  switch (status) {
    case 'en_curso':
      return 'En vivo';
    case 'inscripción_abierta':
      return 'Inscripción abierta';
    case 'próximo':
      return 'Próximo';
    case 'finalizado':
      return 'Finalizado';
    default:
      return status;
  }
};
