import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import { E2E_TITLES } from '../../data/e2eTests'
import { REPOSITORY_URL } from '../../data/profile'
import styles from './TestTerminal.module.css'

const TESTS = Object.values(E2E_TITLES)
const STEP_MS = 420

function getStatus(index, finished) {
  if (index < finished) return 'passed'
  return index === finished ? 'running' : 'waiting'
}

/** Reproduz, linha a linha, a lista de testes e2e que existe neste repositório. */
export default function TestTerminal() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.4 })
  const reduceMotion = useReducedMotion()
  const [progress, setProgress] = useState(0)

  const finished = reduceMotion ? TESTS.length : progress
  const isDone = finished === TESTS.length

  useEffect(() => {
    if (!isInView || isDone) return undefined
    const timer = setTimeout(() => setProgress((value) => value + 1), STEP_MS)
    return () => clearTimeout(timer)
  }, [isInView, isDone, finished])

  return (
    <div ref={ref} className={styles.terminal}>
      <div className={styles.bar}>
        <span>e2e/portfolio.spec.js</span>
        {!reduceMotion && (
          <button type="button" onClick={() => setProgress(0)} disabled={!isDone}>
            repetir
          </button>
        )}
      </div>
      <div className={styles.screen}>
        <p>
          <span className="accent">$</span> npx playwright test
        </p>
        <ul>
          {TESTS.map((title, index) => {
            const status = getStatus(index, finished)
            return (
              <li key={title} className={styles[status]}>
                <span className={styles.mark} aria-hidden="true">
                  {status === 'passed' ? '✓' : '·'}
                </span>
                {title}
              </li>
            )
          })}
        </ul>
      </div>
      <p className={styles.caption}>
        Este site tem a própria suíte Playwright.{' '}
        <a
          href={`${REPOSITORY_URL}/blob/main/e2e/portfolio.spec.js`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Ver os testes
        </a>
      </p>
    </div>
  )
}
