'use client'

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, MapPin, Calendar, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { upcomingTournaments, getCategoryBadgeClass, getStatusBadgeClass, getStatusLabel } from '@/data/tournaments';

gsap.registerPlugin(ScrollTrigger);

export default function ProximosTorneos() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        section.querySelectorAll('.tournament-row'),
        { x: '-6vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const formatDateRange = (start: string, end: string) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' };
    
    if (startDate.getMonth() === endDate.getMonth()) {
      return `${startDate.getDate()}–${endDate.getDate()} ${startDate.toLocaleDateString('es-ES', { month: 'short' })}`;
    }
    return `${startDate.toLocaleDateString('es-ES', options)} – ${endDate.toLocaleDateString('es-ES', options)}`;
  };

  return (
    <section
      ref={sectionRef}
      id="torneos"
      className="w-full bg-ivory py-16 md:py-24 z-20 relative"
    >
      <div className="max-w-7xl mx-auto px-[6vw]">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-cuban-blue font-serif font-bold mb-2">
              Próximos torneos
            </h2>
            <p className="text-text-secondary text-lg">
              Calendario de competencias 2025
            </p>
          </div>
          <button className="text-cuban-red font-medium flex items-center gap-2 hover:underline group">
            Ver calendario completo
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Tournament List */}
        <div className="space-y-4">
          {upcomingTournaments.map((tournament) => (
            <div
              key={tournament.id}
              className="tournament-row bg-white rounded-xl p-5 shadow-card hover:shadow-elevated transition-all duration-300 group"
            >
              <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6">
                {/* Date Block */}
                <div className="flex items-center lg:flex-col lg:items-center lg:min-w-[100px] gap-2 lg:gap-0">
                  <Calendar className="w-5 h-5 text-cuban-blue lg:hidden" />
                  <span className="font-mono text-sm text-text-secondary lg:text-center">
                    {formatDateRange(tournament.startDate, tournament.endDate)}
                  </span>
                </div>

                {/* Tournament Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-serif font-bold text-lg text-text-primary group-hover:text-cuban-blue transition-colors">
                    {tournament.name}
                  </h3>
                  <div className="flex flex-wrap items-center gap-3 mt-1">
                    <span className="flex items-center gap-1 text-sm text-text-secondary">
                      <MapPin className="w-4 h-4" />
                      {tournament.location}
                    </span>
                    <span className="flex items-center gap-1 text-sm text-text-secondary">
                      <Users className="w-4 h-4" />
                      {tournament.registeredPlayers}/{tournament.maxPlayers}
                    </span>
                  </div>
                </div>

                {/* Badges */}
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-block px-3 py-1 text-xs font-medium rounded-full ${getCategoryBadgeClass(
                      tournament.category
                    )}`}
                  >
                    {tournament.category}
                  </span>
                  <span
                    className={`inline-block px-3 py-1 text-xs font-medium rounded-full ${getStatusBadgeClass(
                      tournament.status
                    )}`}
                  >
                    {getStatusLabel(tournament.status)}
                  </span>
                </div>

                {/* CTA */}
                <Button
                  className={`${
                    tournament.status === 'inscripción_abierta'
                      ? 'btn-primary'
                      : 'bg-cuban-blue/10 text-cuban-blue hover:bg-cuban-blue/20'
                  } whitespace-nowrap`}
                >
                  {tournament.status === 'inscripción_abierta'
                    ? 'Inscribirme'
                    : 'Ver detalles'}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
