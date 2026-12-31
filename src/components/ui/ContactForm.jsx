import { useState } from 'react'
import { motion } from 'framer-motion'
import { EMAIL } from '../../data/profile'
import { sendContactMessage } from '../../services/contact'
import styles from './ContactForm.module.css'

export default function ContactForm() {
  const [status, setStatus] = useState('idle')
  const isSending = status === 'sending'

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('sending')

    try {
      await sendContactMessage(Object.fromEntries(new FormData(form)))
      form.reset()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label>
        Seu nome
        <input type="text" name="name" autoComplete="name" required />
      </label>
      <label>
        Seu e-mail
        <input type="email" name="email" autoComplete="email" required />
      </label>
      <label>
        Sua mensagem
        <textarea name="message" rows={5} required />
      </label>
      {/* Campo-armadilha: invisível para pessoas, preenchido por robôs */}
      <input className={styles.trap} type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <motion.button type="submit" disabled={isSending} whileTap={{ scale: 0.96 }}>
        {isSending ? 'Enviando...' : 'Enviar mensagem'}
      </motion.button>

      <div aria-live="polite">
        {status === 'success' && (
          <p className={styles.success}>Mensagem enviada! Respondo assim que possível.</p>
        )}
        {status === 'error' && (
          <p className={styles.error}>
            Não foi possível enviar. Tente de novo ou escreva para{' '}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>
        )}
      </div>
    </form>
  )
}
