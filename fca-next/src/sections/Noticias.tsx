'use client'

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Calendar } from 'lucide-react';
import { newsItems, getCategoryBadgeClass, formatDate } from '@/data/news';

gsap.registerPlugin(ScrollTrigger);

export default function Noticias() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        section.querySelector('.section-header'),
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
          },
        }
      );

      gsap.fromTo(
        section.querySelectorAll('.news-card'),
        { y: 28, opacity: 0 },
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
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="noticias"
      className="w-full bg-ivory py-16 md:py-24 z-20 relative"
    >
      <div className="max-w-7xl mx-auto px-[6vw]">
        {/* Section Header */}
        <div className="section-header flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-cuban-blue font-serif font-bold mb-2">Noticias</h2>
            <p className="text-text-secondary text-lg">
              Lo último del ajedrez cubano
            </p>
          </div>
          <button className="text-cuban-red font-medium flex items-center gap-2 hover:underline group">
            Ver todas
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* News Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {newsItems.map((news) => (
            <article
              key={news.id}
              className="news-card group bg-white rounded-xl overflow-hidden shadow-card card-hover cursor-pointer"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={news.image}
                  alt={news.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span
                    className={`inline-block px-3 py-1 text-xs font-medium rounded-full ${getCategoryBadgeClass(
                      news.category
                    )}`}
                  >
                    {news.category}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 text-text-secondary text-sm mb-3">
                  <Calendar className="w-4 h-4" />
                  <span>{formatDate(news.date)}</span>
                </div>
                <h3 className="font-serif font-bold text-lg text-text-primary mb-2 group-hover:text-cuban-blue transition-colors line-clamp-2">
                  {news.title}
                </h3>
                <p className="text-text-secondary text-sm line-clamp-2">
                  {news.excerpt}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
