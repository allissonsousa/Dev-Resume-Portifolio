import { motion } from 'framer-motion'
import TagList from './TagList'
import styles from './ProjectCard.module.css'

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

/** Guarda a posição do cursor em variáveis CSS, sem causar novas renderizações. */
function trackPointer({ currentTarget, clientX, clientY }) {
  const { left, top } = currentTarget.getBoundingClientRect()
  currentTarget.style.setProperty('--x', `${clientX - left}px`)
  currentTarget.style.setProperty('--y', `${clientY - top}px`)
}

export default function ProjectCard({ project }) {
  const { name, description, image, imagePosition, tags, url } = project

  return (
    <motion.li
      className={styles.card}
      variants={cardVariants}
      whileHover={{ y: -8 }}
      onPointerMove={trackPointer}
    >
      <div className={styles.cover}>
        <img
          src={image}
          alt={`Capa do projeto ${name}`}
          style={{ objectPosition: imagePosition }}
          loading="lazy"
        />
      </div>
      <div className={styles.tags}>
        <TagList tags={tags} />
      </div>
      <div className={styles.body}>
        <h3>{name}</h3>
        <p>{description}</p>
        {url ? (
          <a className={styles.link} href={url} target="_blank" rel="noopener noreferrer">
            Ver projeto<span className="sr-only"> {name}</span>
            <span className={styles.arrows} aria-hidden="true">
              {'>>>'}
            </span>
          </a>
        ) : (
          <span className={styles.private}>Código privado</span>
        )}
      </div>
    </motion.li>
  )
}
