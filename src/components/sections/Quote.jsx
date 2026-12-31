import quoteMark from '../../assets/icons/quote.webp'
import Reveal from '../ui/Reveal'
import styles from './Quote.module.css'

export default function Quote() {
  return (
    <Reveal className={styles.wrapper}>
      <figure className={styles.quote}>
        <blockquote>
          <img className={styles.open} src={quoteMark} alt="" />
          <p>
            "Às vezes, são as pessoas que ninguém imagina que fazem coisas que ninguém
            pode imaginar."
          </p>
        </blockquote>
        <figcaption>
          <img className={styles.close} src={quoteMark} alt="" />— O Jogo da Imitação, filme sobre Alan Turing
        </figcaption>
      </figure>
    </Reveal>
  )
}
