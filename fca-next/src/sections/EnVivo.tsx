'use client'

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Radio, Share2, Users, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

interface LiveGame {
  id: string;
  white: string;
  black: string;
  result: string;
  round: string;
  status: 'playing' | 'finished';
  time?: string;
}

const liveGames: LiveGame[] = [
  {
    id: 'g1',
    white: 'Domínguez, L.',
    black: 'Ortiz, I.',
    result: '½-½',
    round: 'Ronda 6',
    status: 'playing',
    time: '2:14 / 2:23',
  },
  {
    id: 'g2',
    white: 'Quezada, Y.',
    black: 'Bruzón, L.',
    result: '1-0',
    round: 'Ronda 6',
    status: 'finished',
  },
  {
    id: 'g3',
    white: 'Albornoz, C.',
    black: 'Pichot, A.',
    result: '*',
    round: 'Ronda 6',
    status: 'playing',
    time: '1:45 / 1:52',
  },
];

const standings = [
  { pos: 1, name: 'Domínguez, L.', pts: 5.5, tb1: 18.5 },
  { pos: 2, name: 'Ortiz, I.', pts: 5.0, tb1: 17.0 },
  { pos: 3, name: 'Quezada, Y.', pts: 4.5, tb1: 16.5 },
  { pos: 4, name: 'Bruzón, L.', pts: 4.0, tb1: 15.0 },
  { pos: 5, name: 'Albornoz, C.', pts: 4.0, tb1: 14.5 },
  { pos: 6, name: 'Pichot, A.', pts: 3.5, tb1: 14.0 },
  { pos: 7, name: 'Quesada, L.', pts: 3.5, tb1: 13.5 },
  { pos: 8, name: 'González, Y.', pts: 3.0, tb1: 12.5 },
];

export default function EnVivo() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const boardsRef = useRef<HTMLDivElement>(null);
  const standingsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const boards = boardsRef.current;
    const standingsEl = standingsRef.current;

    if (!section || !title || !boards || !standingsEl) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=140%',
          pin: true,
          scrub: 0.6,
          pinSpacing: true,
        },
      });

      // ENTRANCE (0-30%)
      scrollTl
        .fromTo(title, { y: -20, opacity: 0 }, { y: 0, opacity: 1, ease: 'none' }, 0)
        .fromTo(
          boards.children,
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.03, ease: 'none' },
          0.05
        )
        .fromTo(standingsEl, { x: '8vw', opacity: 0 }, { x: 0, opacity: 1, ease: 'none' }, 0.1);

      // SETTLE (30-70%): Hold position

      // EXIT (70-100%)
      scrollTl.fromTo(
        [title, boards, standingsEl],
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="envivo"
      className="relative w-full h-screen overflow-hidden z-50 bg-cuban-blue"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-cuban-blue via-cuban-blue to-[#0a1838]" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col pt-24 pb-8">
        <div className="w-full px-[6vw] flex-1">
          {/* Header */}
          <div
            ref={titleRef}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8"
          >
            <div className="flex items-center gap-3">
              <div className="relative">
                <Radio className="w-6 h-6 text-cuban-red" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-cuban-red rounded-full animate-pulse-live" />
              </div>
              <h2 className="text-white font-serif font-bold">En Vivo</h2>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-white/60 text-sm flex items-center gap-2">
                <Users className="w-4 h-4" />
                12 tableros en juego
              </span>
              <Button
                variant="outline"
                size="sm"
                className="border-white/30 text-white hover:bg-white/10"
              >
                <Share2 className="w-4 h-4 mr-2" />
                Compartir
              </Button>
            </div>
          </div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-[1fr,350px] gap-6 h-[calc(100%-100px)]">
            {/* Live Boards */}
            <div ref={boardsRef} className="space-y-4 overflow-y-auto scrollbar-hide">
              {liveGames.map((game) => (
                <div
                  key={game.id}
                  className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:border-white/20 transition-colors"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-white/60 text-xs flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {game.round}
                    </span>
                    {game.status === 'playing' && (
                      <span className="px-2 py-0.5 bg-cuban-red/20 text-cuban-red text-xs font-medium rounded-full flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-cuban-red rounded-full animate-pulse" />
                        En juego
                      </span>
                    )}
                    {game.status === 'finished' && (
                      <span className="px-2 py-0.5 bg-green-500/20 text-green-400 text-xs font-medium rounded-full">
                        Finalizado
                      </span>
                    )}
                  </div>

                  {/* Players */}
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm font-medium text-white">
                          {game.white.charAt(0)}
                        </div>
                        <span className="text-white font-medium">{game.white}</span>
                        <span className="text-white/40 text-sm">(B)</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm font-medium text-white">
                          {game.black.charAt(0)}
                        </div>
                        <span className="text-white font-medium">{game.black}</span>
                        <span className="text-white/40 text-sm">(N)</span>
                      </div>
                    </div>

                    {/* Result */}
                    <div className="text-center px-6">
                      <p className="text-2xl font-mono font-bold text-white">
                        {game.result}
                      </p>
                      {game.time && (
                        <p className="text-xs text-white/50 mt-1">{game.time}</p>
                      )}
                    </div>

                    {/* Mini Board Placeholder */}
                    <div className="w-20 h-20 bg-white/10 rounded-lg flex items-center justify-center">
                      <div className="grid grid-cols-4 gap-0.5 w-14 h-14">
                        {Array.from({ length: 16 }).map((_, i) => (
                          <div
                            key={i}
                            className={`${
                              (Math.floor(i / 4) + (i % 4)) % 2 === 0
                                ? 'bg-white/20'
                                : 'bg-cuban-blue/40'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Standings */}
            <div
              ref={standingsRef}
              className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 overflow-hidden"
            >
              <div className="bg-white/10 px-4 py-3">
                <h3 className="text-white font-medium text-sm uppercase tracking-wider">
                  Clasificación
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-white/50 text-xs">
                      <th className="px-3 py-2 text-left">#</th>
                      <th className="px-3 py-2 text-left">Jugador</th>
                      <th className="px-3 py-2 text-right">Pts</th>
                      <th className="px-3 py-2 text-right hidden sm:table-cell">TB</th>
                    </tr>
                  </thead>
                  <tbody>
                    {standings.map((player) => (
                      <tr
                        key={player.pos}
                        className="text-sm border-t border-white/5 hover:bg-white/5 transition-colors"
                      >
                        <td className="px-3 py-2">
                          <span
                            className={`font-mono ${
                              player.pos <= 3 ? 'text-capablanca-gold' : 'text-white/60'
                            }`}
                          >
                            {player.pos}
                          </span>
                        </td>
                        <td className="px-3 py-2 text-white">{player.name}</td>
                        <td className="px-3 py-2 text-right font-mono font-medium text-white">
                          {player.pts.toFixed(1)}
                        </td>
                        <td className="px-3 py-2 text-right font-mono text-white/60 hidden sm:table-cell">
                          {player.tb1.toFixed(1)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
