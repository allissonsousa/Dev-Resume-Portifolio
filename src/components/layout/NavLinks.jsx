import { motion } from 'framer-motion'
import { NAV_ITEMS } from '../../data/navigation'
import styles from './NavLinks.module.css'

export default function NavLinks({ activeId, indicatorId, onNavigate }) {
  return (
    <ul className={styles.list}>
      {NAV_ITEMS.map(({ id, label }) => {
        const isActive = id === activeId
        return (
          <li key={id}>
            <a
              className={isActive ? styles.active : styles.link}
              href={`#${id}`}
              aria-current={isActive ? 'location' : undefined}
              onClick={onNavigate}
            >
              <span className="accent" aria-hidden="true">
                #
              </span>
              {label}
              {isActive && (
                <motion.span
                  className={styles.indicator}
                  layoutId={`nav-${indicatorId}`}
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
            </a>
          </li>
        )
      })}
    </ul>
  )
}
