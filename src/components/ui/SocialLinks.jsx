import { SOCIAL_LINKS } from '../../data/profile'
import styles from './SocialLinks.module.css'

export default function SocialLinks({ vertical = false }) {
  return (
    <ul className={vertical ? styles.vertical : styles.horizontal}>
      {SOCIAL_LINKS.map(({ name, icon, url }) => {
        const isExternal = url.startsWith('http')
        return (
          <li key={name}>
            <a
              className={styles.link}
              href={url}
              title={name}
              {...(isExternal && { target: '_blank', rel: 'noopener noreferrer' })}
            >
              <img src={icon} alt={name} width="24" height="24" />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
