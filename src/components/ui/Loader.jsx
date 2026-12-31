import { useEffect } from 'react'
import { motion } from 'framer-motion'
import spinner from '../../assets/icons/loading.webp'
import styles from './Loader.module.css'

const INTRO_MS = 1800

export default function Loader({ onDone }) {
  useEffect(() => {
    const timer = setTimeout(onDone, INTRO_MS)
    return () => clearTimeout(timer)
  }, [onDone])

  return (
    <motion.div
      className={styles.loader}
      role="status"
      exit={{ y: '-100%' }}
      transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
    >
      <img className={styles.spinner} src={spinner} alt="" />
      <p className={styles.phrase}>Construindo, testando, evoluindo</p>
    </motion.div>
  )
}
