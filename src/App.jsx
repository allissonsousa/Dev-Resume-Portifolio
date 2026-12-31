import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import Header from './components/layout/Header'
import SocialRail from './components/layout/SocialRail'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import Quote from './components/sections/Quote'
import Experience from './components/sections/Experience'
import Projects from './components/sections/Projects'
import Skills from './components/sections/Skills'
import About from './components/sections/About'
import Contact from './components/sections/Contact'
import Loader from './components/ui/Loader'
import { markIntroAsSeen, shouldShowIntro } from './utils/intro'

export default function App() {
  const [loading, setLoading] = useState(shouldShowIntro)

  const finishIntro = useCallback(() => {
    markIntroAsSeen()
    setLoading(false)
  }, [])

  // O navegador procura a âncora antes de o React criar as seções
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {loading && <Loader onDone={finishIntro} />}
      </AnimatePresence>

      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <SocialRail />
      <main id="conteudo">
        <Hero ready={!loading} />
        <Quote />
        <Experience />
        <Projects />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
