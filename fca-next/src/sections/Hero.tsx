'use client'

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Radio, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { topPlayers } from '@/data/players';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const widgetRef = useRef<HTMLDivElement>(null);
  const bandRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const widget = widgetRef.current;
    const band = bandRef.current;
    const bg = bgRef.current;

    if (!section || !headline || !widget || !band || !bg) return;

    const ctx = gsap.context(() => {
      // Auto-play entrance animation
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(bg, { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0)
        .fromTo(
          headline.children,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.1 },
          0.2
        )
        .fromTo(
          widget,
          { x: 60, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.8 },
          0.4
        )
        .fromTo(band, { y: '15vh' }, { y: 0, duration: 0.8 }, 0.6);

      // Scroll-driven exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          pinSpacing: true,
          onLeaveBack: () => {
            // Reset to visible when scrolling back
            gsap.set([headline.children, widget], { opacity: 1, y: 0, x: 0 });
            gsap.set(band, { y: 0 });
            gsap.set(bg, { scale: 1 });
          },
        },
      });

      // ENTRANCE (0-30%): Hold position (already visible from load animation)
      // SETTLE (30-70%): Static
      // EXIT (70-100%): Elements exit
      scrollTl
        .fromTo(
          headline.children,
          { y: 0, opacity: 1 },
          { y: '-18vh', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          widget,
          { x: 0, opacity: 1 },
          { x: '10vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(band, { y: 0 }, { y: '-10vh', ease: 'power2.in' }, 0.7)
        .fromTo(bg, { scale: 1 }, { scale: 1.04, ease: 'none' }, 0.5);
    }, section);

    return () => ctx.revert();
  }, []);

  const getTrendIcon = (change: number) => {
    if (change > 0) return <TrendingUp className="w-3 h-3 text-green-500" />;
    if (change < 0) return <TrendingDown className="w-3 h-3 text-cuban-red" />;
    return <Minus className="w-3 h-3 text-text-secondary" />;
  };

  const getTrendClass = (change: number) => {
    if (change > 0) return 'text-green-600';
    if (change < 0) return 'text-cuban-red';
    return 'text-text-secondary';
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden z-10"
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(/hero-chess.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-cuban-blue/80 via-cuban-blue/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-cuban-blue/60 via-transparent to-cuban-blue/30" />
      </div>

      {/* Diagonal Band */}
      <div
        ref={bandRef}
        className="absolute bottom-0 left-0 right-0 z-20"
        style={{
          height: '38vh',
          background: '#F5F2EC',
          clipPath: 'polygon(0 35%, 100% 0, 100% 100%, 0% 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-30 h-full flex items-center">
        <div className="w-full px-[6vw] pt-20">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-8">
            {/* Headline Block */}
            <div ref={headlineRef} className="max-w-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-5 rounded-sm overflow-hidden border border-white/30">
                  <div className="h-1/3 bg-blue-600"></div>
                  <div className="h-1/3 bg-white flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-600"></div>
                  </div>
                  <div className="h-1/3 bg-blue-600"></div>
                </div>
                <span className="text-white/80 text-sm font-medium tracking-wider uppercase">
                  Federación Cubana de Ajedrez
                </span>
              </div>

              <h1 className="text-white font-serif font-bold leading-[0.95] mb-6 heading-gold-rule">
                El ajedrez cubano,
                <br />
                <span className="text-capablanca-gold">orgullo de una nación</span>
              </h1>

              <p className="text-white/80 text-lg md:text-xl max-w-lg mb-8 leading-relaxed">
                49 Grandes Maestros · Deporte Nacional · Herencia Capablanca
              </p>

              <div className="flex flex-wrap gap-4">
                <Button className="btn-primary flex items-center gap-2">
                  Explorar ranking
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  className="border-white/40 text-white hover:bg-white/10 hover:text-white rounded-lg flex items-center gap-2"
                >
                  <Radio className="w-4 h-4" />
                  Ver transmisiones
                </Button>
              </div>
            </div>

            {/* Ranking Widget */}
            <div
              ref={widgetRef}
              className="hidden lg:block w-full max-w-md bg-white/95 backdrop-blur-sm rounded-xl shadow-elevated overflow-hidden"
            >
              <div className="bg-cuban-blue px-5 py-4 flex items-center justify-between">
                <h3 className="text-white font-serif text-lg">Ranking Nacional · Clásico</h3>
                <span className="text-white/60 text-xs font-mono">Abr 2025</span>
              </div>
              <div className="p-2">
                {topPlayers.slice(0, 5).map((player, index) => (
                  <div
                    key={player.id}
                    className="flex items-center gap-3 px-3 py-2.5 hover:bg-cuban-blue/5 rounded-lg transition-colors cursor-pointer group"
                  >
                    <span className="font-mono text-sm text-text-secondary w-6">
                      {index + 1}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-cuban-blue/10 flex items-center justify-center text-xs font-bold text-cuban-blue group-hover:bg-capablanca-gold/20 group-hover:text-capablanca-gold transition-colors">
                      {player.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-text-primary truncate">
                        {player.name}
                      </p>
                      <p className="text-xs text-text-secondary">
                        {player.province} · {player.title}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono font-medium text-text-primary">
                        {player.ratings.classical}
                      </p>
                      <p
                        className={`text-xs font-mono flex items-center justify-end gap-0.5 ${getTrendClass(
                          player.ratingChange.classical
                        )}`}
                      >
                        {getTrendIcon(player.ratingChange.classical)}
                        {player.ratingChange.classical > 0 ? '+' : ''}
                        {player.ratingChange.classical}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-5 py-3 border-t border-border-light">
                <button className="text-sm text-cuban-red font-medium hover:underline w-full text-center">
                  Ver ranking completo
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Chess Piece */}
      <div className="absolute bottom-[20vh] right-[10vw] opacity-5 pointer-events-none z-10">
        <svg width="300" height="300" viewBox="0 0 100 100" fill="white">
          <path d="M50 10 L55 25 L60 25 L60 35 L55 35 L55 45 L65 50 L65 60 L35 60 L35 50 L45 45 L45 35 L40 35 L40 25 L45 25 Z" />
          <rect x="30" y="60" width="40" height="8" rx="2" />
          <rect x="25" y="68" width="50" height="6" rx="2" />
        </svg>
      </div>
    </section>
  );
}
