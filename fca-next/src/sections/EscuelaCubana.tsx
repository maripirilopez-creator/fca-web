'use client'

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BookOpen, GraduationCap, Download, School, Award, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

const programs = [
  {
    icon: <School className="w-6 h-6" />,
    title: 'Ajedrez en las escuelas',
    description: 'Programa nacional que lleva el ajedrez a todas las escuelas primarias de Cuba.',
    stats: '150,000+ estudiantes',
  },
  {
    icon: <Award className="w-6 h-6" />,
    title: 'Formación de árbitros',
    description: 'Cursos de certificación para árbitros nacionales e internacionales.',
    stats: '32 árbitros certificados',
  },
  {
    icon: <Calendar className="w-6 h-6" />,
    title: 'Circuito juvenil',
    description: 'Torneos y competencias para descubrir nuevos talentos.',
    stats: '15 eventos anuales',
  },
];

const materials = [
  { title: 'Manual de táctica básica', type: 'PDF', size: '2.4 MB' },
  { title: 'Aperturas cubanas', type: 'PDF', size: '4.1 MB' },
  { title: 'Ejercicios de finales', type: 'PDF', size: '1.8 MB' },
  { title: 'Plan de entrenamiento', type: 'PDF', size: '3.2 MB' },
];

export default function EscuelaCubana() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        section.querySelectorAll('.program-card'),
        { y: 26, opacity: 0 },
        {
          y: 0,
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

      gsap.fromTo(
        section.querySelectorAll('.material-item'),
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.05,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section.querySelector('.materials-section'),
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
      id="escuela"
      className="w-full bg-ivory py-16 md:py-24 z-70 relative"
    >
      <div className="max-w-7xl mx-auto px-[6vw]">
        {/* Section Header */}
        <div className="grid lg:grid-cols-2 gap-10 mb-16">
          <div>
            <h2 className="text-cuban-blue font-serif font-bold mb-4">
              Escuela Cubana de Ajedrez
            </h2>
            <p className="text-text-secondary leading-relaxed">
              El ajedrez es deporte nacional en Cuba. Desde 1959, la Federación Cubana 
              de Ajedrez trabaja para llevar este noble juego a todos los rincones del 
              país, formando no solo grandes jugadores, sino también ciudadanos con 
              capacidad de pensamiento crítico.
            </p>
          </div>
          <div className="flex items-center justify-start lg:justify-end gap-8">
            <div className="text-center">
              <p className="text-4xl md:text-5xl font-mono font-bold text-capablanca-gold mb-1">
                150K+
              </p>
              <p className="text-sm text-text-secondary">Estudiantes</p>
            </div>
            <div className="w-px h-16 bg-border-light" />
            <div className="text-center">
              <p className="text-4xl md:text-5xl font-mono font-bold text-cuban-blue mb-1">
                16
              </p>
              <p className="text-sm text-text-secondary">Provincias</p>
            </div>
            <div className="w-px h-16 bg-border-light" />
            <div className="text-center">
              <p className="text-4xl md:text-5xl font-mono font-bold text-cuban-red mb-1">
                65+
              </p>
              <p className="text-sm text-text-secondary">Años</p>
            </div>
          </div>
        </div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {programs.map((program) => (
            <div
              key={program.title}
              className="program-card bg-white rounded-xl p-6 shadow-card card-hover"
            >
              <div className="w-12 h-12 rounded-lg bg-cuban-blue/10 flex items-center justify-center text-cuban-blue mb-4">
                {program.icon}
              </div>
              <h3 className="font-serif font-bold text-lg text-text-primary mb-2">
                {program.title}
              </h3>
              <p className="text-text-secondary text-sm mb-4">
                {program.description}
              </p>
              <p className="text-capablanca-gold font-mono text-sm font-medium">
                {program.stats}
              </p>
            </div>
          ))}
        </div>

        {/* Materials Section */}
        <div className="materials-section bg-white rounded-xl shadow-card p-6 md:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-capablanca-gold/10 flex items-center justify-center text-capablanca-gold">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg text-text-primary">
                  Materiales de estudio
                </h3>
                <p className="text-text-secondary text-sm">
                  Descarga gratuita para estudiantes y entrenadores
                </p>
              </div>
            </div>
            <Button className="btn-primary flex items-center gap-2">
              <Download className="w-4 h-4" />
              Ver todos los materiales
            </Button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {materials.map((material) => (
              <div
                key={material.title}
                className="material-item flex items-center gap-3 p-3 rounded-lg border border-border-light hover:border-cuban-blue/30 hover:bg-cuban-blue/5 transition-colors cursor-pointer group"
              >
                <div className="w-10 h-10 rounded-lg bg-cuban-red/10 flex items-center justify-center text-cuban-red flex-shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-text-primary truncate group-hover:text-cuban-blue transition-colors">
                    {material.title}
                  </p>
                  <p className="text-xs text-text-secondary">
                    {material.type} · {material.size}
                  </p>
                </div>
                <Download className="w-4 h-4 text-text-secondary group-hover:text-cuban-blue transition-colors" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
