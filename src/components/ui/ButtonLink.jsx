import styles from './ButtonLink.module.css'

export default function ButtonLink({ href, variant = 'secondary', children }) {
  const isExternal = href.startsWith('http')
  return (
    <a
      className={styles[variant]}
      href={href}
      {...(isExternal && { target: '_blank', rel: 'noopener noreferrer' })}
    >
      {children}
    </a>
  )
}
