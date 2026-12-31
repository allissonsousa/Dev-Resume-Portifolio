import styles from './TagList.module.css'

export default function TagList({ tags }) {
  return (
    <ul className={styles.tags} aria-label="Tecnologias">
      {tags.map((tag) => (
        <li key={tag}>{tag}</li>
      ))}
    </ul>
  )
}
