import ContactForm from '../ui/ContactForm'
import Reveal from '../ui/Reveal'
import SectionTitle from '../ui/SectionTitle'
import SocialLinks from '../ui/SocialLinks'
import styles from './Contact.module.css'

export default function Contact() {
  return (
    <section id="contato">
      <SectionTitle>contatos</SectionTitle>
      <div className={styles.columns}>
        <Reveal className={styles.intro}>
          <p>
            Estou aberto a novas oportunidades em QA, automação de testes e
            desenvolvimento, sejam projetos pontuais ou posições efetivas.
          </p>
          <p>
            Sinta-se à vontade para me contatar ou conhecer mais através das minhas
            redes sociais.
          </p>
          <div className={styles.box}>
            <h3>Me encontre também em</h3>
            <SocialLinks />
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  )
}
