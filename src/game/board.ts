import type { Row } from './rules'

const KEY = 'duck-board'
const starters: Row[] = [{ who: 'Buddy', score: 4200 }, { who: 'Ellie', score: 3400 }, { who: 'Mallard', score: 2600 }, { who: 'Quackers', score: 1800 }, { who: 'Drew', score: 900 }]

const isRow = (r: unknown): r is Row => !!r && typeof (r as Row).who === 'string' && Number.isFinite((r as Row).score)

export function loadBoard(): Row[] {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(KEY) ?? 'null')
    if (Array.isArray(v) && v.length && v.every(isRow)) return v.slice(0, 5)
  } catch { /* storage can be off or hold something old */ }
  return starters
}

export function saveBoard(top: Row[]) {
  try { localStorage.setItem(KEY, JSON.stringify(top)) } catch { /* the score still shows until the page closes */ }
}
