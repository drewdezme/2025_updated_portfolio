import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { answers, topics, type AnswerId } from '@/data/site'
import { findAnswer } from '@/lib/ask'
import { cn } from '@/lib/utils'

export default function AskBox({ current, onAnswer }: { current: AnswerId; onAnswer: (id: AnswerId) => void }) {
  const [draft, setDraft] = useState('')
  const [count, setCount] = useState(0)
  const show = (id: AnswerId) => { setCount((n) => n + 1); onAnswer(id) }
  const ask = (e: FormEvent) => {
    e.preventDefault()
    const id = findAnswer(draft)
    if (!id) return
    setDraft('')
    show(id)
  }
  const answer = answers[current]
  return (
    <div className="panel fade relative flex min-w-0 flex-[1_1_440px] flex-col gap-4 p-[clamp(18px,2.6vw,28px)] [animation-delay:.24s] max-[480px]:basis-full">
      <form onSubmit={ask} className="flex flex-col gap-2.5">
        <label htmlFor="q" className="text-[20px] font-bold">Ask about my work</label>
        <div className="flex gap-2">
          <Input id="q" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Used Databricks?" autoComplete="off" maxLength={200} />
          <Button type="submit" className="font-bold">Ask</Button>
        </div>
      </form>
      <div className="flex flex-wrap gap-x-5 gap-y-0.5">
        {topics.map(({ id, label }) => (
          <button key={id} type="button" aria-pressed={id === current} onClick={() => show(id)}
            className={cn('min-h-11 text-[17px] underline underline-offset-[6px]', id === current ? 'font-bold decoration-accent decoration-[3px]' : 'font-medium decoration-field decoration-1 hover:decoration-accent')}>
            {label}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="flex min-h-[178px] flex-col items-start gap-3 border-t border-line pt-[18px]">
        <p key={count} className={cn('m-0 text-[20px] font-medium leading-normal', count > 0 && 'fade')}>{answer.text}</p>
        {answer.source && <a href={answer.source.href} className="link py-0 text-[17px] font-semibold">{answer.source.label}</a>}
      </div>
      <p className="m-0 text-[15px] leading-[1.45] text-muted">Answers come only from what's published on this site.</p>
    </div>
  )
}
