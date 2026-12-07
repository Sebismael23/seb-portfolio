'use client'

import { useState, useEffect } from 'react'
import BootSequence from '@/components/boot/BootSequence'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/sections/Hero'
import Projects from '@/components/sections/Projects'
import Skills from '@/components/sections/Skills'
import About from '@/components/sections/About'
import Contact from '@/components/sections/Contact'

const BOOT_SESSION_KEY = 'seb-portfolio-booted'

export default function Home() {
  const [showBoot, setShowBoot] = useState(false)

  useEffect(() => {
    try {
      if (!sessionStorage.getItem(BOOT_SESSION_KEY)) {
        setShowBoot(true)
      }
    } catch {
      // sessionStorage unavailable (e.g. strict privacy mode) — skip boot
    }
  }, [])

  const handleBootComplete = () => {
    try {
      sessionStorage.setItem(BOOT_SESSION_KEY, '1')
    } catch {
      // ignore
    }
    setShowBoot(false)
  }

  return (
    <>
      {showBoot && <BootSequence onComplete={handleBootComplete} />}
      <main className="min-h-screen bg-background text-foreground">
        <Navbar />
        <Hero />
        <Projects />
        <Skills />
        <About />
        <Contact />
        <Footer />
      </main>
    </>
  )
}
