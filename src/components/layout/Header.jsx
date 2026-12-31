import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import logo from '../../assets/icons/logo.webp'
import { SECTION_IDS } from '../../data/navigation'
import { useActiveSection } from '../../hooks/useActiveSection'
import NavLinks from './NavLinks'
import styles from './Header.module.css'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const activeId = useActiveSection(SECTION_IDS)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28 })

  useEffect(() => {
    if (!isOpen) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [isOpen])

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a className={styles.brand} href="#home">
          <img src={logo} alt="" width="24" height="24" />
          Allisson
        </a>

        <nav className={styles.desktopNav} aria-label="Principal">
          <NavLinks activeId={activeId} indicatorId="desktop" />
        </nav>

        <button
          type="button"
          className={styles.toggle}
          aria-expanded={isOpen}
          aria-controls="menu-mobile"
          aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            id="menu-mobile"
            className={styles.mobileNav}
            aria-label="Principal"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
          >
            <NavLinks
              activeId={activeId}
              indicatorId="mobile"
              onNavigate={() => setIsOpen(false)}
            />
          </motion.nav>
        )}
      </AnimatePresence>

      <motion.div className={styles.progress} style={{ scaleX: progress }} aria-hidden="true" />
    </header>
  )
}
