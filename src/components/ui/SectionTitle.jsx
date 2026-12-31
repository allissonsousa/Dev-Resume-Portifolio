import { motion } from 'framer-motion'
import styles from './SectionTitle.module.css'

export default function SectionTitle({ children }) {
  return (
    <div className={styles.wrapper}>
      <h2 className={styles.title}>
        <span className="accent" aria-hidden="true">
          #
        </span>
        {children}
      </h2>
      <motion.span
        className={styles.line}
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  )
}
