import { COMPANY_URL } from '../../data/profile'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>
        © {new Date().getFullYear()}{' '}
        <a href={COMPANY_URL} target="_blank" rel="noopener noreferrer">
          Aspixel Web Technology
        </a>
        . Todos os direitos reservados.
      </p>
    </footer>
  )
}
