import { motion } from 'framer-motion'
import { PROJECTS } from '../../data/projects'
import ProjectCard from '../ui/ProjectCard'
import SectionTitle from '../ui/SectionTitle'
import styles from './Projects.module.css'

const listVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

export default function Projects() {
  return (
    <section id="trabalhos">
      <SectionTitle>trabalhos</SectionTitle>
      <motion.ul
        className={styles.list}
        variants={listVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        {PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </motion.ul>
    </section>
  )
}
