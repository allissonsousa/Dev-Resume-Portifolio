import { useEffect, useState } from 'react'

const TYPE_MS = 70
const ERASE_MS = 35
const HOLD_MS = 1900

/** Digita e apaga cada palavra em sequência. Parado, mostra a primeira inteira. */
export function useTypewriter(words, enabled = true) {
  const [state, setState] = useState({ index: 0, length: 0, erasing: false })
  const word = words[state.index]
  const isComplete = !state.erasing && state.length === word.length

  useEffect(() => {
    if (!enabled) return undefined

    const delay = isComplete ? HOLD_MS : state.erasing ? ERASE_MS : TYPE_MS
    const timer = setTimeout(() => {
      setState((current) => {
        if (isComplete) return { ...current, erasing: true }
        if (!current.erasing) return { ...current, length: current.length + 1 }
        if (current.length > 0) return { ...current, length: current.length - 1 }
        return { index: (current.index + 1) % words.length, length: 0, erasing: false }
      })
    }, delay)

    return () => clearTimeout(timer)
  }, [enabled, isComplete, state, words])

  return enabled ? word.slice(0, state.length) : words[0]
}
