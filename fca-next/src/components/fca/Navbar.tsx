'use client'

import { useState, useEffect } from 'react';
import { Menu, X, User } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navLinks = [
  { label: 'Directorio', href: '#directorio' },
  { label: 'Torneos', href: '#torneos' },
  { label: 'En Vivo', href: '#envivo' },
  { label: 'Historia', href: '#historia' },
  { label: 'Escuela', href: '#escuela' },
  { label: 'Federación', href: '#federacion' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-cuban-blue/95 backdrop-blur-md shadow-card-dark py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="w-full px-[6vw] flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center border border-white/20 group-hover:bg-white/20 transition-colors">
              <span className="font-serif font-bold text-white text-lg">FCA</span>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-6 h-4 rounded-sm overflow-hidden">
                <div className="h-1/3 bg-blue-600"></div>
                <div className="h-1/3 bg-white flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-red-600"></div>
                </div>
                <div className="h-1/3 bg-blue-600"></div>
              </div>
              <span className="text-white/80 text-xs font-medium hidden lg:inline">INDER</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.href)}
                className="nav-link text-white/90 hover:text-white"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              className="hidden sm:flex items-center gap-2 border-white/30 text-white hover:bg-white/10 hover:text-white rounded-lg"
            >
              <User className="w-4 h-4" />
              <span className="text-sm font-medium">Mi perfil</span>
            </Button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="absolute inset-0 bg-cuban-blue/98 backdrop-blur-lg" />
        <div className="relative h-full flex flex-col pt-24 pb-8 px-6">
          <div className="flex flex-col gap-2">
            {navLinks.map((link, index) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.href)}
                className="text-left text-white text-xl font-serif py-4 border-b border-white/10 hover:text-capablanca-gold transition-colors"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {link.label}
              </button>
            ))}
          </div>
          <div className="mt-auto">
            <Button className="w-full bg-cuban-red hover:bg-cuban-red/90 text-white py-4 rounded-lg">
              <User className="w-5 h-5 mr-2" />
              Mi perfil
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
