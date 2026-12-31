import portrait from '../../assets/sobre.webp'
import Reveal from '../ui/Reveal'
import SectionTitle from '../ui/SectionTitle'
import styles from './About.module.css'

export default function About() {
  return (
    <section id="sobre">
      <SectionTitle>sobre-mim</SectionTitle>
      <div className={styles.columns}>
        <Reveal className={styles.text}>
          <p>
            Sou analista de QA e desenvolvedor. Em QA, atuo principalmente com automação
            de testes, testes e2e e documentação de testes, usando Playwright, Cypress,
            Postman e SQL, dentro da rotina de backlog e metodologias ágeis.
          </p>
          <p>
            Como desenvolvedor, crio sites e sistemas web com PHP, JavaScript, React, Node
            e Vue. Um exemplo é a Capricho da Moda, loja virtual com painel administrativo
            feita em PHP e MySQL. Saber como o software é construído me ajuda a encontrar
            onde ele pode falhar.
          </p>
          <p>
            Também desenvolvo sistemas agênticos de automação com Python, LLM, RAG e MCP.
            Antes disso, passei um ano como estagiário em análise de dados e suporte de
            sistemas, onde aprendi a investigar um problema até a causa.
          </p>
        </Reveal>
        <Reveal className={styles.portrait} y={40}>
          <img src={portrait} alt="Retrato de Allisson" width="900" height="900" loading="lazy" />
        </Reveal>
      </div>
    </section>
  )
}
