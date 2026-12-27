export interface Row { who: string; score: number }

export const levels = [
  { n: 2, ducks: 6, shots: 9, lo: 19, hi: 25, wave: 0.25, size: 104, pts: 100, hint: 'Next up: 6 slow ducks, 9 shots.' },
  { n: 3, ducks: 9, shots: 12, lo: 28, hi: 36, wave: 0.7, size: 92, pts: 150, hint: 'Next up: 9 quicker ducks, 12 shots.' },
  { n: 4, ducks: 12, shots: 15, lo: 38, hi: 50, wave: 1.5, size: 78, pts: 200, hint: 'Next up: 12 fast, jumpy ducks, 15 shots.' },
]

// Morning, late afternoon, sunset
export const looks = [
  { sky: 'linear-gradient(#79C0EC, #D6EFF8 70%)', sun: '#FFF4C4', glow: 'rgba(255,244,196,.55)', hud: '#1D3A26' },
  { sky: 'linear-gradient(#9CC8E0, #FDE8B8 72%)', sun: '#FFDD82', glow: 'rgba(255,221,130,.6)', hud: '#2C3A1B' },
  { sky: 'linear-gradient(#F0A08A, #FFDDA3 72%)', sun: '#FFF0C2', glow: 'rgba(255,240,194,.7)', hud: '#1C2A25' },
]

export const tidyName = (s: string) => s.replace(/[^\p{L}\p{N} ]/gu, '').replace(/^ +/, '').slice(0, 10)

// The place a score would take. Ties go below whoever got there first.
export const rank = (top: Row[], score: number) => top.filter((q) => q.score >= score).length + 1
