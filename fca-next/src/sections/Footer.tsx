'use client'

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MapPin, Facebook, Youtube, Instagram, ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const footerLinks = {
  directorio: [
    { label: 'Jugadores', href: '#directorio' },
    { label: 'Árbitros', href: '#' },
    { label: 'Entrenadores', href: '#' },
    { label: 'Clubes', href: '#' },
  ],
  torneos: [
    { label: 'Calendario', href: '#torneos' },
    { label: 'Capablanca Memorial', href: '#' },
    { label: 'Campeonato Nacional', href: '#' },
    { label: 'Resultados', href: '#' },
  ],
  institucional: [
    { label: 'Historia', href: '#historia' },
    { label: 'Escuela Cubana', href: '#escuela' },
    { label: 'Normativa', href: '#' },
    { label: 'Transparencia', href: '#' },
  ],
};

const provinces = [
  'La Habana', 'Pinar del Río', 'Artemisa', 'Mayabeque', 'Matanzas',
  'Cienfuegos', 'Villa Clara', 'Sancti Spíritus', 'Ciego de Ávila',
  'Camagüey', 'Las Tunas', 'Holguín', 'Granma', 'Santiago de Cuba',
  'Guantánamo', 'Isla de la Juventud',
];

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        footer.querySelector('.footer-content'),
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: footer,
            start: 'top 85%',
          },
        }
      );
    }, footer);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      id="federacion"
      className="w-full bg-cuban-blue z-80 relative"
    >
      <div className="footer-content">
        {/* Main Footer */}
        <div className="max-w-7xl mx-auto px-[6vw] py-16">
          <div className="grid lg:grid-cols-[1.5fr,1fr,1fr,1fr] gap-10">
            {/* Brand Column */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center border border-white/20">
                  <span className="font-serif font-bold text-white text-xl">FCA</span>
                </div>
                <div className="w-8 h-5 rounded-sm overflow-hidden">
                  <div className="h-1/3 bg-blue-600"></div>
                  <div className="h-1/3 bg-white flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-red-600"></div>
                  </div>
                  <div className="h-1/3 bg-blue-600"></div>
                </div>
              </div>
              <p className="text-white/70 mb-6 max-w-sm">
                Federación Cubana de Ajedrez. El ajedrez es deporte nacional en Cuba.
                Formando campeones desde 1959.
              </p>
              <div className="flex items-center gap-4">
                <a
                  href="#"
                  className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white/70 hover:bg-white/20 hover:text-white transition-colors"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white/70 hover:bg-white/20 hover:text-white transition-colors"
                >
                  <Youtube className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white/70 hover:bg-white/20 hover:text-white transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Links Columns */}
            <div>
              <h4 className="text-white font-medium mb-4 text-sm uppercase tracking-wider">
                Directorio
              </h4>
              <ul className="space-y-2">
                {footerLinks.directorio.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-white/60 hover:text-white text-sm transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-medium mb-4 text-sm uppercase tracking-wider">
                Torneos
              </h4>
              <ul className="space-y-2">
                {footerLinks.torneos.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-white/60 hover:text-white text-sm transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-medium mb-4 text-sm uppercase tracking-wider">
                Institucional
              </h4>
              <ul className="space-y-2">
                {footerLinks.institucional.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-white/60 hover:text-white text-sm transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Provinces Map */}
          <div className="mt-12 pt-10 border-t border-white/10">
            <h4 className="text-white/60 text-sm uppercase tracking-wider mb-4">
              Provincias afiliadas
            </h4>
            <div className="flex flex-wrap gap-2">
              {provinces.map((province) => (
                <span
                  key={province}
                  className="px-3 py-1 bg-white/5 text-white/60 text-xs rounded-full hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                >
                  {province}
                </span>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="mt-10 pt-10 border-t border-white/10">
            <div className="grid sm:grid-cols-3 gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white/60">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-wider">Email</p>
                  <p className="text-white text-sm">info@feda.inder.cu</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white/60">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-wider">Teléfono</p>
                  <p className="text-white text-sm">+53 7 555 0123</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white/60">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-wider">Dirección</p>
                  <p className="text-white text-sm">La Habana, Cuba</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-[6vw] py-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-white/40 text-sm">
                © 2025 Federación Cubana de Ajedrez. Todos los derechos reservados.
              </p>
              <div className="flex items-center gap-6">
                <span className="text-white/40 text-sm flex items-center gap-2">
                  Afiliado a
                  <a href="#" className="text-white/60 hover:text-white flex items-center gap-1">
                    FIDE
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </span>
                <span className="text-white/40 text-sm">INDER</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
