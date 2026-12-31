import { motion } from 'framer-motion'
import diamonds from '../../assets/icons/diamonds.webp'
import { SKILL_GROUPS } from '../../data/skills'
import SectionTitle from '../ui/SectionTitle'
import styles from './Skills.module.css'

const listVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

/** Cada caixa se abre de cima para baixo, como na versão original. */
const boxVariants = {
  hidden: { opacity: 0, clipPath: 'inset(0 0 100% 0)' },
  visible: {
    opacity: 1,
    clipPath: 'inset(0 0 0% 0)',
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function Skills() {
  return (
    <section id="skills">
      <SectionTitle>skills</SectionTitle>
      <div className={styles.columns}>
        <div className={styles.shapes} aria-hidden="true">
          <span className={styles.dots} />
          <span className={styles.squareLarge} />
          <img src={diamonds} alt="" loading="lazy" />
          <span className={styles.dotsSecond} />
          <span className={styles.squareSmall} />
        </div>
        <motion.ul
          className={styles.groups}
          variants={listVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {SKILL_GROUPS.map(({ id, title, items }) => (
            <motion.li key={id} className={styles.group} variants={boxVariants}>
              <h3>{title}</h3>
              <ul>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
