const STORAGE_KEY = 'intro-vista'

/** A abertura aparece uma vez por sessão e nunca para quem prefere menos movimento. */
export function shouldShowIntro() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    return !sessionStorage.getItem(STORAGE_KEY)
  } catch {
    return false
  }
}

export function markIntroAsSeen() {
  try {
    sessionStorage.setItem(STORAGE_KEY, '1')
  } catch {
    // Armazenamento bloqueado pelo navegador: a abertura só não fica registrada.
  }
}
