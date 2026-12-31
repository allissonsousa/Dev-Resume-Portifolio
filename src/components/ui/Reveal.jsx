import { motion } from 'framer-motion'

/** Revela o conteúdo uma única vez, quando ele entra na tela. */
export default function Reveal({ children, className, delay = 0, x = 0, y = 24 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
