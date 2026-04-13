'use client'

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TrendingUp, TrendingDown, Minus, ArrowRight } from 'lucide-react';
import { topPlayers, topWomenPlayers, getTitleBadgeClass } from '@/data/players';
import type { Player } from '@/data/players';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

gsap.registerPlugin(ScrollTrigger);

type Modality = 'classical' | 'rapid' | 'blitz';
type Gender = 'male' | 'female';

export default function RankingNacional() {
  const sectionRef = useRef<HTMLElement>(null);
  const [modality, setModality] = useState<Modality>('classical');
  const [gender, setGender] = useState<Gender>('male');

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        section.querySelector('.ranking-container'),
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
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

  const getPlayers = (): Player[] => {
    return gender === 'male' ? topPlayers : topWomenPlayers;
  };

  const getRating = (player: Player): number => {
    return player.ratings[modality];
  };

  const getRatingChange = (player: Player): number => {
    return player.ratingChange[modality];
  };

  const getTrendIcon = (change: number) => {
    if (change > 0) return <TrendingUp className="w-3 h-3" />;
    if (change < 0) return <TrendingDown className="w-3 h-3" />;
    return <Minus className="w-3 h-3" />;
  };

  const getTrendClass = (change: number) => {
    if (change > 0) return 'text-green-600';
    if (change < 0) return 'text-cuban-red';
    return 'text-text-secondary';
  };

  const getMedalColor = (index: number): string => {
    if (index === 0) return 'border-l-capablanca-gold bg-capablanca-gold/5';
    if (index === 1) return 'border-l-silver bg-silver/5';
    if (index === 2) return 'border-l-bronze bg-bronze/5';
    return 'border-l-transparent';
  };

  return (
    <section
      ref={sectionRef}
      id="ranking"
      className="w-full bg-ivory py-16 md:py-24 z-20 relative"
    >
      <div className="max-w-7xl mx-auto px-[6vw]">
        <div className="grid lg:grid-cols-[1fr,1.5fr] gap-10">
          {/* Left Column - Controls */}
          <div>
            <h2 className="text-cuban-blue font-serif font-bold mb-4">
              Ranking Nacional
            </h2>
            <p className="text-text-secondary mb-8">
              Clasificación en tiempo real de los mejores jugadores cubinos.
              Actualizado mensualmente por la FCA.
            </p>

            {/* Modality Tabs */}
            <div className="mb-6">
              <label className="text-xs font-medium uppercase tracking-wider text-text-secondary mb-2 block">
                Modalidad
              </label>
              <Tabs
                value={modality}
                onValueChange={(v) => setModality(v as Modality)}
              >
                <TabsList className="bg-white border border-border-light">
                  <TabsTrigger
                    value="classical"
                    className="data-[state=active]:bg-cuban-blue data-[state=active]:text-white"
                  >
                    Clásico
                  </TabsTrigger>
                  <TabsTrigger
                    value="rapid"
                    className="data-[state=active]:bg-cuban-blue data-[state=active]:text-white"
                  >
                    Rápido
                  </TabsTrigger>
                  <TabsTrigger
                    value="blitz"
                    className="data-[state=active]:bg-cuban-blue data-[state=active]:text-white"
                  >
                    Blitz
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            {/* Gender Toggle */}
            <div className="mb-8">
              <label className="text-xs font-medium uppercase tracking-wider text-text-secondary mb-2 block">
                Categoría
              </label>
              <Tabs
                value={gender}
                onValueChange={(v) => setGender(v as Gender)}
              >
                <TabsList className="bg-white border border-border-light">
                  <TabsTrigger
                    value="male"
                    className="data-[state=active]:bg-cuban-blue data-[state=active]:text-white"
                  >
                    Masculino
                  </TabsTrigger>
                  <TabsTrigger
                    value="female"
                    className="data-[state=active]:bg-cuban-blue data-[state=active]:text-white"
                  >
                    Femenino
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            <button className="text-cuban-red font-medium flex items-center gap-2 hover:underline group">
              Ver ranking completo
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Right Column - Table */}
          <div className="ranking-container bg-white rounded-xl shadow-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-cuban-blue/5">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-text-secondary">
                      #
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-text-secondary">
                      Jugador
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-text-secondary">
                      {modality === 'classical'
                        ? 'Clásico'
                        : modality === 'rapid'
                        ? 'Rápido'
                        : 'Blitz'}
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-text-secondary">
                      Δ
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-text-secondary hidden sm:table-cell">
                      Rápido
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-text-secondary hidden sm:table-cell">
                      Blitz
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-light">
                  {getPlayers().map((player, index) => (
                    <tr
                      key={player.id}
                      className={`hover:bg-cuban-blue/5 transition-colors border-l-4 ${getMedalColor(
                        index
                      )}`}
                    >
                      <td className="px-4 py-3">
                        <span className="font-mono text-text-secondary">
                          {index + 1}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-cuban-blue/10 flex items-center justify-center text-xs font-bold text-cuban-blue">
                            {player.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-medium text-text-primary text-sm">
                              {player.name}
                            </p>
                            <div className="flex items-center gap-2">
                              <span
                                className={`inline-block px-1.5 py-0.5 text-[10px] font-medium rounded ${getTitleBadgeClass(
                                  player.title
                                )}`}
                              >
                                {player.title}
                              </span>
                              <span className="text-xs text-text-secondary">
                                {player.province}
                              </span>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <span className="font-mono font-medium text-text-primary">
                          {getRating(player)}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <span
                          className={`font-mono text-xs flex items-center justify-end gap-0.5 ${getTrendClass(
                            getRatingChange(player)
                          )}`}
                        >
                          {getTrendIcon(getRatingChange(player))}
                          {getRatingChange(player) > 0 ? '+' : ''}
                          {getRatingChange(player)}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right hidden sm:table-cell">
                        <span className="font-mono text-sm text-text-secondary">
                          {player.ratings.rapid}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right hidden sm:table-cell">
                        <span className="font-mono text-sm text-text-secondary">
                          {player.ratings.blitz}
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
