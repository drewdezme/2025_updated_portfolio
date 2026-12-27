import type { AnswerId } from '@/data/site'

// Order matters: the first match wins.
const rules: [RegExp, AnswerId][] = [
  [/quack|duck/, 'duck'],
  [/contract|openapi|\bapis?\b/, 'api'],
  [/\b(ai|llms?|rag|gpt|agents?|agentic)\b/, 'ai'],
  [/databricks|\bdata\b|\bsql\b|pipeline|splunk/, 'data'],
  [/\bnow\b|current|feith|pitroster/, 'now'],
  [/\bbest\b|strength|good at/, 'best'],
]

export function findAnswer(question: string): AnswerId | null {
  const q = question.trim().toLowerCase()
  if (!q) return null
  return rules.find(([pattern]) => pattern.test(q))?.[1] ?? 'miss'
}
