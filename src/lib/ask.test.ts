import { describe, expect, it } from 'vitest'
import { answers, projectSets, jobs } from '@/data/site'
import { findAnswer } from './ask'

describe('findAnswer', () => {
  it.each([
    ['Used Databricks?', 'data'], ['Does he know SQL?', 'data'], ['any AI projects', 'ai'], ['how do the agents work', 'ai'],
    ['What is he doing now?', 'now'], ['what is he best at', 'best'], ['OpenAPI tests?', 'api'], ['duck hunt', 'duck'],
    ['What is his salary?', 'miss'], ['is he certain about email', 'miss'],
  ])('%s', (q, id) => expect(findAnswer(q)).toBe(id))
  it('ignores an empty question', () => expect(findAnswer('   ')).toBeNull())
})

describe('published facts', () => {
  const everything = JSON.stringify({ answers, projectSets, jobs })
  it('has no phone number', () => {
    expect(everything).not.toMatch(/\(?\d{3}\)?[ -]\d{3}-\d{4}/)
  })
})
