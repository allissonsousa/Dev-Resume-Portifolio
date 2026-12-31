import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import diamonds from '../../assets/icons/diamonds.webp'
import mesh from '../../assets/icons/mesh.webp'
import portrait from '../../assets/perfil.webp'
import styles from './HeroPortrait.module.css'

const SPRING = { stiffness: 90, damping: 18 }

/** Foto com camadas que se deslocam em profundidades diferentes conforme o cursor. */
export default function HeroPortrait() {
  const reduceMotion = useReducedMotion()
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const x = useSpring(pointerX, SPRING)
  const y = useSpring(pointerY, SPRING)

  const backX = useTransform(x, (value) => value * -36)
  const backY = useTransform(y, (value) => value * -36)
  const frontX = useTransform(x, (value) => value * 48)
  const frontY = useTransform(y, (value) => value * 48)

  function handlePointerMove(event) {
    if (reduceMotion || event.pointerType !== 'mouse') return
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
    pointerX.set((event.clientX - left) / width - 0.5)
    pointerY.set((event.clientY - top) / height - 0.5)
  }

  function handlePointerLeave() {
    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <figure
      className={styles.portrait}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className={styles.stage}>
        <motion.div className={styles.diamonds} style={{ x: backX, y: backY }}>
          <img src={diamonds} alt="" />
        </motion.div>
        <img
          className={styles.photo}
          src={portrait}
          alt="Allisson sorrindo, de óculos e camiseta escura"
          width="400"
          height="400"
          fetchPriority="high"
        />
        <motion.div className={styles.mesh} style={{ x: frontX, y: frontY }}>
          <img src={mesh} alt="" />
        </motion.div>
      </div>
      <figcaption className={styles.caption}>
        <span className="accent">#</span>Atualmente -- Analista de QA
        <br />
        Fundador e desenvolvedor na Aspixel Web Technology
      </figcaption>
    </figure>
  )
}
