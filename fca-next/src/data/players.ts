export interface Player {
  id: string;
  name: string;
  title: 'GM' | 'IM' | 'FM' | 'CM' | 'WGM' | 'WIM' | 'WFM' | null;
  province: string;
  club?: string;
  fideId: string;
  cnj: string;
  ratings: {
    classical: number;
    rapid: number;
    blitz: number;
  };
  ratingChange: {
    classical: number;
    rapid: number;
    blitz: number;
  };
  gender: 'M' | 'F';
  birthYear?: number;
  photo?: string;
}

export const topPlayers: Player[] = [
  {
    id: '1',
    name: 'Domínguez Pérez, Lenier',
    title: 'GM',
    province: 'La Habana',
    club: 'Cienfuegos',
    fideId: '3501345',
    cnj: 'C-001',
    ratings: { classical: 2745, rapid: 2680, blitz: 2720 },
    ratingChange: { classical: 12, rapid: -5, blitz: 8 },
    gender: 'M',
    birthYear: 1983,
  },
  {
    id: '2',
    name: 'Quezada Pérez, Yuniesky',
    title: 'GM',
    province: 'Villa Clara',
    club: 'Villa Clara',
    fideId: '3504391',
    cnj: 'C-002',
    ratings: { classical: 2620, rapid: 2580, blitz: 2605 },
    ratingChange: { classical: -3, rapid: 7, blitz: -2 },
    gender: 'M',
    birthYear: 1984,
  },
  {
    id: '3',
    name: 'Ortiz Suárez, Isan',
    title: 'GM',
    province: 'Holguín',
    club: 'Holguín',
    fideId: '3507162',
    cnj: 'C-003',
    ratings: { classical: 2605, rapid: 2550, blitz: 2580 },
    ratingChange: { classical: 7, rapid: 12, blitz: 5 },
    gender: 'M',
    birthYear: 1989,
  },
  {
    id: '4',
    name: 'Bruzón Batista, Lázaro',
    title: 'GM',
    province: 'Las Tunas',
    club: 'Las Tunas',
    fideId: '3501972',
    cnj: 'C-004',
    ratings: { classical: 2595, rapid: 2540, blitz: 2570 },
    ratingChange: { classical: -8, rapid: -2, blitz: 3 },
    gender: 'M',
    birthYear: 1981,
  },
  {
    id: '5',
    name: 'Albornoz Cabrera, Carlos',
    title: 'GM',
    province: 'Camagüey',
    club: 'Camagüey',
    fideId: '3518736',
    cnj: 'C-005',
    ratings: { classical: 2580, rapid: 2520, blitz: 2555 },
    ratingChange: { classical: 15, rapid: 8, blitz: 10 },
    gender: 'M',
    birthYear: 1998,
  },
  {
    id: '6',
    name: 'Pichot, Alan',
    title: 'GM',
    province: 'La Habana',
    club: 'La Habana',
    fideId: '35185300',
    cnj: 'C-006',
    ratings: { classical: 2570, rapid: 2510, blitz: 2540 },
    ratingChange: { classical: -5, rapid: 3, blitz: -7 },
    gender: 'M',
    birthYear: 1998,
  },
  {
    id: '7',
    name: 'Quesada Pérez, Luis Ernesto',
    title: 'GM',
    province: 'Santiago de Cuba',
    club: 'Santiago de Cuba',
    fideId: '3504392',
    cnj: 'C-007',
    ratings: { classical: 2560, rapid: 2500, blitz: 2530 },
    ratingChange: { classical: 2, rapid: -4, blitz: 6 },
    gender: 'M',
    birthYear: 1988,
  },
  {
    id: '8',
    name: 'González Pérez, Yasser',
    title: 'GM',
    province: 'Matanzas',
    club: 'Matanzas',
    fideId: '3507416',
    cnj: 'C-008',
    ratings: { classical: 2550, rapid: 2490, blitz: 2520 },
    ratingChange: { classical: -2, rapid: 5, blitz: -3 },
    gender: 'M',
    birthYear: 1992,
  },
  {
    id: '9',
    name: 'Hernández Carmenates, Holden',
    title: 'GM',
    province: 'Granma',
    club: 'Granma',
    fideId: '3506704',
    cnj: 'C-009',
    ratings: { classical: 2540, rapid: 2480, blitz: 2510 },
    ratingChange: { classical: 4, rapid: -1, blitz: 2 },
    gender: 'M',
    birthYear: 1984,
  },
  {
    id: '10',
    name: 'Vázquez Igarza, Renier',
    title: 'GM',
    province: 'Pinar del Río',
    club: 'Pinar del Río',
    fideId: '3503056',
    cnj: 'C-010',
    ratings: { classical: 2530, rapid: 2470, blitz: 2500 },
    ratingChange: { classical: -6, rapid: 9, blitz: -4 },
    gender: 'M',
    birthYear: 1979,
  },
];

export const topWomenPlayers: Player[] = [
  {
    id: 'w1',
    name: 'Ordaz Valdés, Lisandra',
    title: 'WGM',
    province: 'Pinar del Río',
    club: 'Pinar del Río',
    fideId: '3507904',
    cnj: 'C-W01',
    ratings: { classical: 2420, rapid: 2380, blitz: 2405 },
    ratingChange: { classical: 8, rapid: 5, blitz: 3 },
    gender: 'F',
    birthYear: 1988,
  },
  {
    id: 'w2',
    name: 'Llaudy Pérez, Yaniela',
    title: 'WGM',
    province: 'La Habana',
    club: 'La Habana',
    fideId: '3509260',
    cnj: 'C-W02',
    ratings: { classical: 2380, rapid: 2340, blitz: 2365 },
    ratingChange: { classical: -2, rapid: 7, blitz: -1 },
    gender: 'F',
    birthYear: 1990,
  },
  {
    id: 'w3',
    name: 'Miranda Llanes, Yuleidis',
    title: 'WIM',
    province: 'Santiago de Cuba',
    club: 'Santiago de Cuba',
    fideId: '3510672',
    cnj: 'C-W03',
    ratings: { classical: 2320, rapid: 2280, blitz: 2305 },
    ratingChange: { classical: 12, rapid: 4, blitz: 8 },
    gender: 'F',
    birthYear: 1995,
  },
  {
    id: 'w4',
    name: 'Pérez Candelario, Yerisbel',
    title: 'WIM',
    province: 'Holguín',
    club: 'Holguín',
    fideId: '3512345',
    cnj: 'C-W04',
    ratings: { classical: 2280, rapid: 2240, blitz: 2265 },
    ratingChange: { classical: 5, rapid: -3, blitz: 2 },
    gender: 'F',
    birthYear: 1997,
  },
  {
    id: 'w5',
    name: 'García Pérez, Roxangel',
    title: 'WFM',
    province: 'Villa Clara',
    club: 'Villa Clara',
    fideId: '3514567',
    cnj: 'C-W05',
    ratings: { classical: 2240, rapid: 2200, blitz: 2225 },
    ratingChange: { classical: -4, rapid: 6, blitz: -2 },
    gender: 'F',
    birthYear: 2000,
  },
];

export const allPlayers: Player[] = [
  ...topPlayers,
  ...topWomenPlayers,
  {
    id: '11',
    name: 'De la Paz Perdomo, Frank',
    title: 'GM',
    province: 'Cienfuegos',
    club: 'Cienfuegos',
    fideId: '3501828',
    cnj: 'C-011',
    ratings: { classical: 2520, rapid: 2460, blitz: 2490 },
    ratingChange: { classical: 3, rapid: -2, blitz: 5 },
    gender: 'M',
    birthYear: 1975,
  },
  {
    id: '12',
    name: 'Nogueiras Santiago, Jesús',
    title: 'GM',
    province: 'Matanzas',
    club: 'Matanzas',
    fideId: '3500020',
    cnj: 'C-012',
    ratings: { classical: 2510, rapid: 2450, blitz: 2480 },
    ratingChange: { classical: -1, rapid: 4, blitz: -3 },
    gender: 'M',
    birthYear: 1959,
  },
  {
    id: '13',
    name: 'Delgado Ramírez, Neuris',
    title: 'GM',
    province: 'Sancti Spíritus',
    club: 'Sancti Spíritus',
    fideId: '3501696',
    cnj: 'C-013',
    ratings: { classical: 2500, rapid: 2440, blitz: 2470 },
    ratingChange: { classical: 6, rapid: -5, blitz: 2 },
    gender: 'M',
    birthYear: 1981,
  },
  {
    id: '14',
    name: 'Pérez Rodríguez, Luis Manuel',
    title: 'IM',
    province: 'La Habana',
    club: 'La Habana',
    fideId: '3503364',
    cnj: 'C-014',
    ratings: { classical: 2480, rapid: 2420, blitz: 2450 },
    ratingChange: { classical: -3, rapid: 8, blitz: -1 },
    gender: 'M',
    birthYear: 1985,
  },
  {
    id: '15',
    name: 'Gómez Fontal, Orelbis',
    title: 'IM',
    province: 'Ciego de Ávila',
    club: 'Ciego de Ávila',
    fideId: '3507905',
    cnj: 'C-015',
    ratings: { classical: 2460, rapid: 2400, blitz: 2430 },
    ratingChange: { classical: 9, rapid: 3, blitz: 6 },
    gender: 'M',
    birthYear: 1991,
  },
];

export const provinces = [
  'La Habana',
  'Pinar del Río',
  'Artemisa',
  'Mayabeque',
  'Matanzas',
  'Cienfuegos',
  'Villa Clara',
  'Sancti Spíritus',
  'Ciego de Ávila',
  'Camagüey',
  'Las Tunas',
  'Holguín',
  'Granma',
  'Santiago de Cuba',
  'Guantánamo',
  'Isla de la Juventud',
];

export const getTitleBadgeClass = (title: string | null): string => {
  if (!title) return 'bg-text-secondary/10 text-text-secondary border border-text-secondary/30';
  
  switch (title) {
    case 'GM':
    case 'WGM':
      return 'badge-gm';
    case 'IM':
    case 'WIM':
      return 'badge-im';
    case 'FM':
    case 'WFM':
      return 'badge-fm';
    default:
      return 'bg-text-secondary/10 text-text-secondary border border-text-secondary/30';
  }
};

export const getTitleFullName = (title: string | null): string => {
  if (!title) return '';
  
  const titles: Record<string, string> = {
    'GM': 'Gran Maestro',
    'WGM': 'Gran Maestra',
    'IM': 'Maestro Internacional',
    'WIM': 'Maestra Internacional',
    'FM': 'Maestro FIDE',
    'WFM': 'Maestra FIDE',
    'CM': 'Candidato a Maestro',
  };
  
  return titles[title] || title;
};
