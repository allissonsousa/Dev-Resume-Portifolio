import { motion, useReducedMotion } from 'framer-motion'
import { HERO_FOCUS } from '../../data/profile'
import { useTypewriter } from '../../hooks/useTypewriter'
import ButtonLink from '../ui/ButtonLink'
import HeroPortrait from './HeroPortrait'
import styles from './Hero.module.css'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function Hero({ ready }) {
  const reduceMotion = useReducedMotion()
  const focus = useTypewriter(HERO_FOCUS, ready && !reduceMotion)

  return (
    <section id="home" className={styles.hero}>
      <motion.div
        className={styles.summary}
        variants={containerVariants}
        initial="hidden"
        animate={ready ? 'visible' : 'hidden'}
      >
        <motion.h1 variants={itemVariants}>
          Sou <span className="accent">analista de QA</span> e{' '}
          <span className="accent">desenvolvedor</span> com foco em{' '}
          <span className="sr-only">{HERO_FOCUS.join(', ')}</span>
          <span className={styles.typed} aria-hidden="true">
            {focus}
            <span className={styles.caret} />
          </span>
        </motion.h1>
        <motion.p className={styles.motto} variants={itemVariants}>
          "Criatividade e inovação sempre andam de mãos dadas"
        </motion.p>
        <motion.div className={styles.actions} variants={itemVariants}>
          <ButtonLink href="#contato" variant="primary">
            Contate-me!!
          </ButtonLink>
          <ButtonLink href="#trabalhos">Ver trabalhos</ButtonLink>
        </motion.div>
      </motion.div>

      <HeroPortrait />
    </section>
  )
}
