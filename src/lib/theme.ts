import { useCallback, useState } from 'react'

export const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// theme.js sets the first value before the page draws.
export function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  const flip = useCallback(() => {
    const next = !document.documentElement.classList.contains('dark')
    const apply = () => {
      document.documentElement.classList.toggle('dark', next)
      setDark(next)
      try { localStorage.setItem('theme', next ? 'dark' : 'light') } catch { /* storage can be off */ }
    }
    if (calm() || !document.startViewTransition) apply()
    else document.startViewTransition(apply)
  }, [])
  return { dark, flip }
}
