import { useRef, useState, type TouchEvent } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { art } from '@/components/projectArt'
import { projectSets, type AnswerId, type Project } from '@/data/site'

const total = projectSets.reduce((n, s) => n + s.projects.length, 0)

function Card({ p, onAsk }: { p: Project; onAsk: (id: AnswerId) => void }) {
  const link = p.link
  return (
    <article className="panel glow fade flex flex-col items-start gap-2.5 p-6">
      <svg aria-hidden viewBox="0 0 190 64" className="mb-2.5 hidden h-16 w-[190px] sm:block">{art[p.art]}</svg>
      <h3 className="m-0 text-[21px] font-bold leading-tight">{p.title}</h3>
      {p.when && <div className="text-[16px] text-muted">{p.when}</div>}
      <p className="m-0 text-[17px] leading-[1.55]">{p.text}</p>
      <div className="mt-auto pt-1 text-[15px] leading-[1.45] text-muted">{p.tech}</div>
      {link?.href && <a href={link.href} className="link relative z-10">{link.label}</a>}
      {link?.ask && <a href="#top" onClick={() => onAsk(link.ask!)} className="link relative z-10">{link.label}</a>}
    </article>
  )
}

export default function Projects({ onAsk }: { onAsk: (id: AnswerId) => void }) {
  const [set, setSet] = useState(0)
  const [all, setAll] = useState(false)
  const start = useRef<{ x: number; y: number } | null>(null)
  const move = (by: number) => setSet((n) => (n + by + projectSets.length) % projectSets.length)
  const swipeStart = (e: TouchEvent) => { start.current = { x: e.touches[0].clientX, y: e.touches[0].clientY } }
  const swipeEnd = (e: TouchEvent) => {
    if (!start.current || all) return
    const dx = e.changedTouches[0].clientX - start.current.x, dy = e.changedTouches[0].clientY - start.current.y
    start.current = null
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.8) move(dx < 0 ? 1 : -1)
  }
  const first = projectSets.slice(0, set).reduce((n, s) => n + s.projects.length, 0) + 1
  const shown = all ? projectSets : [projectSets[set]]
  return (
    <section id="work" className="relative flex flex-col gap-7 pb-[clamp(60px,8vw,104px)]">
      <h2 className="heading reveal">Things I've made</h2>
      <p className="m-0 -mt-3.5">Oldest first, ending with PitRoster, the newest.</p>
      <div className="-mb-2 flex flex-wrap items-center justify-between gap-x-5 gap-y-3">
        <div className="flex items-center gap-2">
          {!all && <>
            <Button variant="outline" size="icon" aria-label="Previous three projects" onClick={() => move(-1)}><ChevronLeft aria-hidden size={22} /></Button>
            <Button variant="outline" size="icon" aria-label="Next three projects" onClick={() => move(1)}><ChevronRight aria-hidden size={22} /></Button>
          </>}
          <div aria-live="polite" className={all ? 'leading-[1.35]' : 'ml-2 leading-[1.35]'}>
            <div className="font-bold">{all ? 'All earlier projects' : projectSets[set].name}</div>
            <div className="text-[16px] text-muted">{all ? `${total} projects` : `${first} to ${first + projectSets[set].projects.length - 1} of ${total}`}</div>
          </div>
        </div>
        <Button variant="outline" aria-expanded={all} onClick={() => setAll((v) => !v)}>{all ? 'Show three at a time' : `Show all ${total}`}</Button>
      </div>
      <div onTouchStart={swipeStart} onTouchEnd={swipeEnd} className="grid touch-pan-y gap-6 sm:min-h-[420px] md:grid-cols-3">
        {shown.flatMap((s) => s.projects).map((p) => <Card key={p.title} p={p} onAsk={onAsk} />)}
      </div>
      <article id="pitroster" className="panel glow reveal flex flex-wrap">
        <div className="flex min-w-0 flex-[1_1_380px] flex-col items-start justify-center gap-3 p-[clamp(22px,3.4vw,40px)] max-[480px]:basis-full">
          <h3 className="m-0 text-[34px] font-bold leading-[1.15]">PitRoster</h3>
          <div className="text-[16px] text-muted">2026, the newest</div>
          <p className="m-0 max-w-[480px]">Race day for RC car clubs, without the clipboard. Organizers publish a race, racers enter from their phones, and the entry list exports to the timing software.</p>
          <p className="m-0 max-w-[480px] text-muted">I lead the product, design and architecture. AI agents build it: one writes the code, one reviews it, and one tries to prove it wrong. Tests have to pass, and I sign off on anything risky.</p>
          <div className="text-[16px] text-muted">React, TypeScript, SQL, Cloudflare, Stripe</div>
          <a href="https://pitroster.com" className="link relative z-10">Visit pitroster.com</a>
        </div>
        <div aria-hidden className="flex min-h-[340px] min-w-0 flex-[1_1_340px] items-end justify-center rounded-b-[13px] bg-[#050505] px-5 pt-9 max-[480px]:basis-full md:rounded-l-none md:rounded-r-[13px]">
          <div className="flex w-[290px] flex-col gap-4 rounded-t-[22px] border border-b-0 border-[#33382E] bg-[#171A15] px-[22px] pb-[30px] pt-7 text-[17px] leading-[1.35] text-[#F2F5EE]">
            <div className="text-[34px] font-bold leading-[1.1]">You're in</div>
            <div className="h-[3px] bg-[#B6F03C]" />
            <div className="text-[#B9C1B0]">Sample club race</div>
            {['13.5 Stock', 'Open'].map((c) => <div key={c} className="flex justify-between"><span>{c}</span><span className="font-bold text-[#B6F03C]">Paid</span></div>)}
            <div className="rounded-lg bg-[#B6F03C] p-[11px] text-center font-bold text-[#0B0D0A]">I'm here</div>
          </div>
        </div>
      </article>
    </section>
  )
}
