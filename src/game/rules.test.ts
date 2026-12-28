import { expect, it } from 'vitest'
import { levels, rank, tidyName } from './rules'

const top = [{ who: 'A', score: 400 }, { who: 'B', score: 200 }]
it('ranks a score, with ties going below', () => {
  expect(rank(top, 500)).toBe(1)
  expect(rank(top, 200)).toBe(3)
})
it('cleans names without blocking other alphabets', () => {
  expect(tidyName('  <b>Zoë!</b> the Great')).toBe('bZoëb the ')
  expect(tidyName('東京 1')).toBe('東京 1')
})
it('gives three spare shots each round', () => levels.forEach((l) => expect(l.shots - l.ducks).toBe(3)))
