'use client'

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Users, Award, Gavel, Trophy } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface StatItem {
  value: number;
  label: string;
  icon: React.ReactNode;
}

const stats: StatItem[] = [
  { value: 49, label: 'Grandes Maestros', icon: <Award className="w-6 h-6" /> },
  { value: 768, label: 'Jugadores registrados', icon: <Users className="w-6 h-6" /> },
  { value: 32, label: 'Árbitros nacionales', icon: <Gavel className="w-6 h-6" /> },
  { value: 15, label: 'Torneos en 2025', icon: <Trophy className="w-6 h-6" /> },
];

function AnimatedNumber({ value, inView }: { value: number; inView: boolean }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const duration = 800;
    const startTime = Date.now();
    const startValue = 0;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(startValue + (value - startValue) * easeProgress);
      setDisplayValue(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [value, inView]);

  return <span className="font-mono">{displayValue}</span>;
}

export default function StatsStrip() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top 75%',
        onEnter: () => setInView(true),
      });

      gsap.fromTo(
        section.querySelectorAll('.stat-item'),
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-ivory py-10 border-y border-border-light z-20 relative"
    >
      <div className="max-w-6xl mx-auto px-[6vw]">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="stat-item flex flex-col items-center text-center"
            >
              <div className="w-12 h-12 rounded-full bg-cuban-blue/10 flex items-center justify-center text-cuban-blue mb-3">
                {stat.icon}
              </div>
              <p className="text-3xl md:text-4xl font-mono font-bold text-cuban-blue mb-1">
                <AnimatedNumber value={stat.value} inView={inView} />
              </p>
              <p className="text-sm text-text-secondary">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
