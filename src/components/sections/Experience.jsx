import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { EXPERIENCES } from '../../data/experience'
import Reveal from '../ui/Reveal'
import SectionTitle from '../ui/SectionTitle'
import TagList from '../ui/TagList'
import TestTerminal from '../ui/TestTerminal'
import styles from './Experience.module.css'

export default function Experience() {
  const timelineRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 60%'],
  })
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 26 })

  return (
    <section id="experiencia">
      <SectionTitle>experiência</SectionTitle>
      <div className={styles.columns}>
        <div ref={timelineRef} className={styles.timeline}>
          <motion.span className={styles.line} style={{ scaleY: lineScale }} aria-hidden="true" />
          <ol>
            {EXPERIENCES.map(({ id, tag, title, description, stack }) => (
              <li key={id} className={styles.item}>
                <Reveal x={-24} y={0}>
                  <p className={styles.tag}>{tag}</p>
                  <h3>{title}</h3>
                  <p className={styles.description}>{description}</p>
                  <TagList tags={stack} />
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
        <Reveal className={styles.terminal} delay={0.15}>
          <TestTerminal />
        </Reveal>
      </div>
    </section>
  )
}
