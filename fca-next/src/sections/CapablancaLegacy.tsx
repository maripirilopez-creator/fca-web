'use client'

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

export default function CapablancaLegacy() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const content = contentRef.current;
    const rule = ruleRef.current;

    if (!section || !image || !content || !rule) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=125%',
          pin: true,
          scrub: 0.6,
          pinSpacing: true,
        },
      });

      // ENTRANCE (0-30%)
      scrollTl
        .fromTo(image, { x: '-50vw', opacity: 0 }, { x: 0, opacity: 1, ease: 'none' }, 0)
        .fromTo(content, { x: '50vw', opacity: 0 }, { x: 0, opacity: 1, ease: 'none' }, 0)
        .fromTo(rule, { scaleX: 0 }, { scaleX: 1, ease: 'none' }, 0.15);

      // SETTLE (30-70%): Hold position

      // EXIT (70-100%)
      scrollTl
        .fromTo(image, { y: 0, opacity: 1 }, { y: '-10vh', opacity: 0, ease: 'power2.in' }, 0.7)
        .fromTo(content, { y: 0, opacity: 1 }, { y: '-8vh', opacity: 0, ease: 'power2.in' }, 0.7);
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="historia"
      className="relative w-full h-screen overflow-hidden z-30 bg-cuban-blue"
    >
      {/* Chessboard Pattern Background */}
      <div className="absolute inset-0 opacity-[0.04]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="chess" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <rect x="0" y="0" width="20" height="20" fill="currentColor" />
              <rect x="20" y="20" width="20" height="20" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#chess)" className="text-ivory" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="w-full px-[6vw]">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Image */}
            <div
              ref={imageRef}
              className="relative aspect-[4/5] max-h-[70vh] rounded-xl overflow-hidden shadow-card-dark"
            >
              <img
                src="/capablanca-portrait.jpg"
                alt="José Raúl Capablanca"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cuban-blue/60 via-transparent to-transparent" />
              
              {/* Caption */}
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-white/60 text-sm font-mono mb-1">1888 – 1942</p>
                <p className="text-white font-serif text-xl">José Raúl Capablanca</p>
              </div>
            </div>

            {/* Content */}
            <div ref={contentRef} className="text-white">
              <div className="flex items-center gap-3 mb-6">
                <Quote className="w-8 h-8 text-capablanca-gold" />
              </div>

              <blockquote className="font-serif text-2xl md:text-3xl lg:text-4xl leading-tight mb-6">
                "El ajedrez no es solo un juego;
                <br />
                <span className="text-capablanca-gold">es una forma de pensar."</span>
              </blockquote>

              <div
                ref={ruleRef}
                className="w-24 h-0.5 bg-capablanca-gold mb-6 origin-left"
              />

              <p className="text-white/80 text-lg mb-2">
                José Raúl Capablanca · Campeón Mundial 1921–1927
              </p>

              <p className="text-white/60 leading-relaxed mb-8 max-w-lg">
                Cuba, cuna del tercer Campeón Mundial de ajedrez, mantiene viva su 
                tradición centenaria. Su legado inspira a cada nueva generación de 
                jugadores cubanos.
              </p>

              <Button
                variant="outline"
                className="border-white/40 text-white hover:bg-white/10 hover:text-white rounded-lg flex items-center gap-2"
              >
                Explorar la historia
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-20 w-32 h-32 border border-white/10 rounded-full opacity-50" />
      <div className="absolute bottom-20 left-1/2 w-24 h-24 border border-capablanca-gold/20 rounded-full opacity-50" />
    </section>
  );
}
