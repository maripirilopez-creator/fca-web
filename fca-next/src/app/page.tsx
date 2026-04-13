'use client'

import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from '@/components/fca/Navbar'
import Hero from '@/sections/Hero'
import StatsStrip from '@/sections/StatsStrip'
import Noticias from '@/sections/Noticias'
import ProximosTorneos from '@/sections/ProximosTorneos'
import RankingNacional from '@/sections/RankingNacional'
import CapablancaLegacy from '@/sections/CapablancaLegacy'
import Directorio from '@/sections/Directorio'
import EnVivo from '@/sections/EnVivo'
import Historia from '@/sections/Historia'
import EscuelaCubana from '@/sections/EscuelaCubana'
import Footer from '@/sections/Footer'

gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  useEffect(() => {
    const timer = setTimeout(() => {
      const pinned = ScrollTrigger.getAll()
        .filter((st) => st.vars.pin)
        .sort((a, b) => a.start - b.start)

      const maxScroll = ScrollTrigger.maxScroll(window)

      if (!maxScroll || pinned.length === 0) return

      const pinnedRanges = pinned.map((st) => ({
        start: st.start / maxScroll,
        end: (st.end ?? st.start) / maxScroll,
        center:
          (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
      }))

      ScrollTrigger.create({
        snap: {
          snapTo: (value) => {
            const inPinned = pinnedRanges.some(
              (r) => value >= r.start - 0.08 && value <= r.end + 0.08
            )
            if (!inPinned) return value
            const target = pinnedRanges.reduce(
              (closest, r) =>
                Math.abs(r.center - value) < Math.abs(closest - value)
                  ? r.center
                  : closest,
              pinnedRanges[0]?.center ?? 0
            )
            return target
          },
          duration: { min: 0.15, max: 0.35 },
          delay: 0,
          ease: 'power2.out',
        },
      })
    }, 500)

    return () => {
      clearTimeout(timer)
      ScrollTrigger.getAll().forEach((st) => st.kill())
    }
  }, [])

  return (
    <div className="relative">
      <div className="grain-overlay" />
      <Navbar />
      <main className="relative">
        <Hero />
        <StatsStrip />
        <Noticias />
        <ProximosTorneos />
        <RankingNacional />
        <CapablancaLegacy />
        <Directorio />
        <EnVivo />
        <Historia />
        <EscuelaCubana />
        <Footer />
      </main>
    </div>
  )
}
