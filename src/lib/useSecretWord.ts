import { useEffect, useRef } from 'react'

// Calls onFound when someone types the word anywhere on the page, except in a text box.
export function useSecretWord(word: string, onFound: () => void) {
  const found = useRef(onFound)
  found.current = onFound
  useEffect(() => {
    let typed = '', last = 0
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || !e.key || e.key.length !== 1) return
      const el = e.target as HTMLElement | null
      if (el && (/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) || el.isContentEditable)) return
      if (Date.now() - last > 2500) typed = ''
      last = Date.now()
      if (/[a-z]/i.test(e.key)) typed = (typed + e.key.toLowerCase()).slice(-word.length)
      if (typed === word) { typed = ''; e.preventDefault(); found.current() }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [word])
}
