'use client'

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Medal, Trophy, Calendar } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

const timelineEvents: TimelineEvent[] = [
  {
    year: '1888',
    title: 'Nace Capablanca',
    description: 'José Raúl Capablanca nace el 19 de noviembre en La Habana.',
  },
  {
    year: '1921',
    title: 'Campeón Mundial',
    description: 'Capablanca derrota a Emanuel Lasker y se corona Campeón Mundial.',
  },
  {
    year: '1927',
    title: 'Pierde el título',
    description: 'Alexander Alekhine le arrebata el título mundial en Buenos Aires.',
  },
  {
    year: '1939',
    title: 'Partida legendaria',
    description: 'Empate seminal contra Mikhail Botvinnik en la Olimpiada de Buenos Aires.',
  },
  {
    year: '1942',
    title: 'Fallece Capablanca',
    description: 'El 8 de marzo fallece en Nueva York, dejando un legado eterno.',
  },
  {
    year: '1959',
    title: 'Fundación de la FCA',
    description: 'Se crea la Federación Cubana de Ajedrez como organismo rector.',
  },
  {
    year: '2025',
    title: '49 Grandes Maestros',
    description: 'Cuba alcanza la cifra récord de 49 Grandes Maestros activos.',
  },
];

const olympiadResults = [
  { year: '2022', place: 'Chennai', result: 'Bronce', category: 'Open' },
  { year: '2018', place: 'Batumi', result: 'Plata', category: 'Femenino' },
  { year: '2016', place: 'Baku', result: 'Bronce', category: 'Open' },
  { year: '2014', place: 'Tromsø', result: 'Bronce', category: 'Open' },
  { year: '2012', place: 'Estambul', result: 'Oro', category: 'Femenino' },
  { year: '2008', place: 'Dresde', result: 'Plata', category: 'Open' },
];

export default function Historia() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        section.querySelectorAll('.timeline-node'),
        { scale: 0.8, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
          },
        }
      );

      gsap.fromTo(
        section.querySelectorAll('.olympiad-row'),
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.05,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section.querySelector('.olympiad-section'),
            start: 'top 75%',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const getMedalColor = (result: string): string => {
    switch (result) {
      case 'Oro':
        return 'text-capablanca-gold bg-capablanca-gold/10';
      case 'Plata':
        return 'text-silver bg-silver/10';
      case 'Bronce':
        return 'text-bronze bg-bronze/10';
      default:
        return 'text-text-secondary bg-text-secondary/10';
    }
  };

  return (
    <section
      ref={sectionRef}
      className="w-full bg-ivory py-16 md:py-24 z-60 relative"
    >
      <div className="max-w-7xl mx-auto px-[6vw]">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-cuban-blue font-serif font-bold mb-3">
            Historia y tradición
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Más de un siglo de excelencia ajedrecística cubana, desde Capablanca hasta la nueva generación.
          </p>
        </div>

        {/* Timeline */}
        <div className="mb-20">
          <h3 className="font-serif font-bold text-xl text-cuban-blue mb-8 flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Línea de tiempo
          </h3>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border-light md:-translate-x-px" />

            {/* Timeline Events */}
            <div className="space-y-8">
              {timelineEvents.map((event, index) => (
                <div
                  key={event.year}
                  className={`timeline-node relative flex items-start gap-6 md:gap-0 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Node */}
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-capablanca-gold rounded-full border-2 border-ivory md:-translate-x-1.5 mt-1.5 z-10" />

                  {/* Content */}
                  <div
                    className={`ml-12 md:ml-0 md:w-[45%] ${
                      index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'
                    }`}
                  >
                    <span className="font-mono text-capablanca-gold font-bold text-lg">
                      {event.year}
                    </span>
                    <h4 className="font-serif font-bold text-text-primary mt-1">
                      {event.title}
                    </h4>
                    <p className="text-text-secondary text-sm mt-1">
                      {event.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Olympiad Results */}
        <div className="olympiad-section">
          <h3 className="font-serif font-bold text-xl text-cuban-blue mb-8 flex items-center gap-2">
            <Trophy className="w-5 h-5" />
            Cuba en las Olimpiadas
          </h3>
          <div className="bg-white rounded-xl shadow-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-cuban-blue/5">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-text-secondary">
                      Año
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-text-secondary">
                      Sede
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-text-secondary">
                      Categoría
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-text-secondary">
                      Medalla
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-light">
                  {olympiadResults.map((result) => (
                    <tr
                      key={result.year}
                      className="olympiad-row hover:bg-cuban-blue/5 transition-colors"
                    >
                      <td className="px-4 py-3 font-mono text-text-primary">
                        {result.year}
                      </td>
                      <td className="px-4 py-3 text-text-primary">{result.place}</td>
                      <td className="px-4 py-3 text-text-secondary">{result.category}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${getMedalColor(
                            result.result
                          )}`}
                        >
                          <Medal className="w-3.5 h-3.5" />
                          {result.result}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
