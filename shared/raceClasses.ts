/** Edit this list, then restart `npm run dev:race` (or redeploy). LiveTime class names must match exactly. */
export const DEFAULT_RACE_CLASSES = [
  'F1',
  'Stock',
  '2500kv Hardbody',
  'Open Mod A',
  'Open Mod B',
  'Novice',
  'Open/mod',
] as const

export const DEFAULT_RACE_CLASSES_JSON = JSON.stringify([...DEFAULT_RACE_CLASSES])
