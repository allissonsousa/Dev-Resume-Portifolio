import { motion } from 'framer-motion'
import SocialLinks from '../ui/SocialLinks'
import styles from './SocialRail.module.css'

export default function SocialRail() {
  return (
    <aside className={styles.rail} aria-label="Redes sociais">
      <motion.span
        className={styles.line}
        aria-hidden="true"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      />
      <SocialLinks vertical />
    </aside>
  )
}
