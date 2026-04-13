'use client'

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Search, Filter, MapPin } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { allPlayers, provinces, getTitleBadgeClass } from '@/data/players';

gsap.registerPlugin(ScrollTrigger);

type TitleFilter = 'all' | 'GM' | 'IM' | 'FM' | 'CM' | 'none';
type ProvinceFilter = 'all' | string;

export default function Directorio() {
  const sectionRef = useRef<HTMLElement>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [titleFilter, setTitleFilter] = useState<TitleFilter>('all');
  const [provinceFilter, setProvinceFilter] = useState<ProvinceFilter>('all');

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        section.querySelector('.search-container'),
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
          },
        }
      );

      gsap.fromTo(
        section.querySelectorAll('.player-card'),
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.05,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 65%',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const filteredPlayers = allPlayers.filter((player) => {
    const matchesSearch =
      searchQuery === '' ||
      player.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      player.fideId.includes(searchQuery) ||
      player.cnj.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesTitle =
      titleFilter === 'all' ||
      (titleFilter === 'none' && !player.title) ||
      player.title === titleFilter;

    const matchesProvince =
      provinceFilter === 'all' || player.province === provinceFilter;

    return matchesSearch && matchesTitle && matchesProvince;
  });

  const titleOptions: { value: TitleFilter; label: string }[] = [
    { value: 'all', label: 'Todos' },
    { value: 'GM', label: 'GM' },
    { value: 'IM', label: 'IM' },
    { value: 'FM', label: 'FM' },
    { value: 'CM', label: 'CM' },
    { value: 'none', label: 'Sin título' },
  ];

  return (
    <section
      ref={sectionRef}
      id="directorio"
      className="w-full bg-ivory py-16 md:py-24 z-40 relative"
    >
      <div className="max-w-7xl mx-auto px-[6vw]">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="text-cuban-blue font-serif font-bold mb-3">
            Directorio de jugadores
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Busca entre los 768 jugadores registrados en la Federación Cubana de Ajedrez.
            Filtra por nombre, provincia, título o FIDE ID.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="search-container mb-10">
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary" />
              <Input
                type="text"
                placeholder="Buscar por nombre, provincia, título o FIDE ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 py-4 h-14 bg-white border-border-light rounded-xl text-base shadow-card focus-visible:ring-cuban-blue"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-3">
            {/* Title Filter */}
            <div className="flex items-center gap-2 bg-white rounded-lg p-1 shadow-sm border border-border-light">
              <Filter className="w-4 h-4 text-text-secondary ml-2" />
              {titleOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setTitleFilter(option.value)}
                  className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                    titleFilter === option.value
                      ? 'bg-cuban-blue text-white'
                      : 'text-text-secondary hover:text-text-primary hover:bg-cuban-blue/5'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>

            {/* Province Filter */}
            <div className="flex items-center gap-2">
              <select
                value={provinceFilter}
                onChange={(e) => setProvinceFilter(e.target.value)}
                className="px-4 py-2 bg-white border border-border-light rounded-lg text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-cuban-blue/20"
              >
                <option value="all">Todas las provincias</option>
                {provinces.map((province) => (
                  <option key={province} value={province}>
                    {province}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Players Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredPlayers.map((player) => (
            <div
              key={player.id}
              className="player-card bg-white rounded-xl p-4 shadow-card card-hover cursor-pointer group"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="w-12 h-12 rounded-full bg-cuban-blue/10 flex items-center justify-center text-lg font-bold text-cuban-blue group-hover:bg-capablanca-gold/20 group-hover:text-capablanca-gold transition-colors">
                  {player.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-text-primary text-sm truncate group-hover:text-cuban-blue transition-colors">
                    {player.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    {player.title && (
                      <Badge
                        variant="outline"
                        className={`text-[10px] px-1.5 py-0 ${getTitleBadgeClass(
                          player.title
                        )}`}
                      >
                        {player.title}
                      </Badge>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1 text-xs text-text-secondary mb-3">
                <MapPin className="w-3 h-3" />
                {player.province}
              </div>

              {/* Ratings */}
              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-border-light">
                <div className="text-center">
                  <p className="text-[10px] text-text-secondary uppercase tracking-wider mb-0.5">
                    Clásico
                  </p>
                  <p className="font-mono font-medium text-sm text-text-primary">
                    {player.ratings.classical}
                  </p>
                </div>
                <div className="text-center border-x border-border-light">
                  <p className="text-[10px] text-text-secondary uppercase tracking-wider mb-0.5">
                    Rápido
                  </p>
                  <p className="font-mono font-medium text-sm text-text-primary">
                    {player.ratings.rapid}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] text-text-secondary uppercase tracking-wider mb-0.5">
                    Blitz
                  </p>
                  <p className="font-mono font-medium text-sm text-text-primary">
                    {player.ratings.blitz}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredPlayers.length === 0 && (
          <div className="text-center py-12">
            <p className="text-text-secondary">
              No se encontraron jugadores con los filtros seleccionados.
            </p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => {
                setSearchQuery('');
                setTitleFilter('all');
                setProvinceFilter('all');
              }}
            >
              Limpiar filtros
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}

