import { Component, type FormEvent, type PointerEvent, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { levels, looks, rank, tidyName, type Row } from './rules'
import { Pic } from './Pic'
import { loadBoard, saveBoard } from './board'

interface Duck { id: number; x: number; y: number; v: number; w: number }
interface Fall { key: number; x: number; y: number; v: number; a: number; spin: number; back: boolean }
interface Mark { id: number; x: number; y: number; hit: boolean; out?: boolean }
interface State {
  mode: 'idle' | 'play' | 'ready' | 'entry' | 'board'
  up: boolean; r: number; score: number; ammo: number; hits: number; of: number; miss: number; bonus: boolean
  d: Duck[]; falls: Fall[]; marks: Mark[]; cross: { x: number; y: number; touch: boolean } | null; kick: boolean
  ini: string; nudge: boolean; mine: number; played: boolean; top: Row[]
}

const num = (n: number) => n.toLocaleString('en-US')
const btn = 'btn min-h-12 rounded-lg bg-[#12242E] px-6 text-[17px] font-semibold text-white [--accent:#D8382B]'

export default class DuckGame extends Component<{ onClose: () => void }, State> {
  state: State = {
    mode: 'idle', up: true, r: 0, score: 0, ammo: levels[0].shots, hits: 0, of: 0, miss: 0, bonus: false,
    d: [], falls: [], marks: [], cross: null, kick: false, ini: '', nudge: false, mine: -1, played: false, top: loadBoard(),
  }
  raf = 0; still = false; sent = 0; ids = 0; last = 0; hop = 0; dry = 0; hitNow = false; gone = false
  timers = new Set<ReturnType<typeof setTimeout>>()

  componentDidMount() { this.gone = false }
  componentWillUnmount() { this.gone = true; cancelAnimationFrame(this.raf); this.timers.forEach(clearTimeout) }

  later(fn: () => void, ms: number) {
    const t = setTimeout(() => { this.timers.delete(t); if (!this.gone) fn() }, ms)
    this.timers.add(t)
  }

  spawn(r: number, first = false): Duck {
    const L = levels[r], right = Math.random() > 0.5, id = this.ids++
    this.sent++
    if (this.still) return { id, x: 6 + Math.random() * 74, y: 4 + Math.random() * 52, v: right ? 1 : -1, w: 0 }
    const v = L.lo + Math.random() * (L.hi - L.lo), back = first ? Math.random() * 14 : 0
    return { id, x: right ? -24 - back : 104 + back, y: 6 + Math.random() * 46, v: right ? v : -v, w: Math.random() * 6 }
  }
  next(): Duck[] { const { r } = this.state; return this.sent < levels[r].ducks ? [this.spawn(r)] : [] }

  begin(r: number, fresh: boolean) {
    const L = levels[r]
    this.still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    this.sent = 0; this.dry = 0; this.hitNow = false
    this.last = this.hop = performance.now()
    const d = Array.from({ length: L.n }, () => this.spawn(r, true))
    this.setState((q) => ({ mode: 'play', up: false, r, score: fresh ? 0 : q.score, ammo: L.shots, hits: 0, of: L.ducks, miss: 0, bonus: false, falls: [], marks: [], d }))
    cancelAnimationFrame(this.raf)
    this.raf = requestAnimationFrame(this.tick)
  }

  tick = (t: number) => {
    const s = this.state, L = levels[s.r]
    if (s.mode === 'play') {
      if (s.ammo <= 0 && !this.dry) this.dry = t + 900
      if ((this.dry && t > this.dry) || (!s.d.length && !s.falls.length)) { this.endRound(); return }
      const dt = Math.min(0.06, (t - this.last) / 1000)
      if (this.still) {
        if (t - this.hop > 1900 - s.r * 350) { this.hop = t; this.setState({ d: s.d.flatMap(() => this.next()) }) }
      } else if (dt >= 0.016) {
        this.last = t
        this.setState({
          falls: s.falls.map((f) => ({ ...f, v: f.v + 190 * dt, y: f.y + f.v * dt, a: f.a + f.spin * dt })).filter((f) => f.y < 96),
          d: s.d.flatMap((b) => {
            const x = b.x + b.v * dt
            if (x > 122 || x < -40) return this.next()
            return [{ ...b, x, y: Math.max(1, Math.min(62, b.y + Math.sin(t / 230 + b.w) * L.wave)) }]
          }),
        })
      }
    }
    this.raf = requestAnimationFrame(this.tick)
  }

  endRound() {
    const s = this.state
    const bonus = s.hits === s.of && s.miss === 0, score = s.score + (bonus ? 500 : 0)
    const base = { d: [], falls: [], cross: null, bonus, score }
    if (s.r < 2) { this.setState({ ...base, mode: 'ready', r: s.r + 1, ammo: levels[s.r + 1].shots, up: true }); return }
    const fits = score > 0 && rank(s.top, score) <= 5
    this.setState({ ...base, mode: fits ? 'entry' : 'board', up: fits, mine: -1, ini: '', nudge: false, played: true })
    if (fits) this.later(() => document.getElementById('duck-name')?.focus({ preventScroll: true }), 60)
  }

  // Shared by pointer and keyboard. True when a duck was hit.
  tag(id: number) {
    const s = this.state, b = s.d.find((q) => q.id === id)
    if (!b || s.mode !== 'play' || s.ammo <= 0) return false
    const fresh = this.next()
    const fall: Fall[] = this.still ? [] : [{ key: id, x: b.x, y: b.y, v: -14, a: 0, spin: b.v > 0 ? 260 : -260, back: b.v < 0 }]
    this.setState((q) => ({ score: q.score + levels[q.r].pts, hits: q.hits + 1, falls: [...q.falls, ...fall], d: q.d.flatMap((k) => (k.id === id ? fresh : [k])) }))
    return true
  }
  point(e: PointerEvent<HTMLElement>) {
    const b = e.currentTarget.getBoundingClientRect()
    return { x: ((e.clientX - b.left) / b.width) * 100, y: ((e.clientY - b.top) / b.height) * 100 }
  }
  shot = (e: PointerEvent<HTMLElement>) => {
    const { mode, ammo } = this.state
    if (mode !== 'play' || ammo <= 0 || (e.target as HTMLElement).closest('[data-close]')) return
    const hit = this.hitNow, touch = e.pointerType === 'touch', at = this.point(e), id = this.ids++
    this.hitNow = false
    this.setState((s) => ({ kick: true, ammo: s.ammo - 1, miss: s.miss + (hit ? 0 : 1), cross: { ...at, touch }, marks: [...s.marks, { id, ...at, hit }] }))
    // Show where the shot landed, then fade it out
    this.later(() => this.setState((s) => ({ marks: s.marks.map((m) => (m.id === id ? { ...m, out: true } : m)) })), 450)
    this.later(() => this.setState((s) => ({ marks: s.marks.filter((m) => m.id !== id) })), 1100)
    this.later(() => this.setState((s) => ({ kick: false, cross: touch ? null : s.cross })), touch ? 260 : 110)
  }
  aim = (e: PointerEvent<HTMLElement>) => { if (this.state.mode === 'play' && e.pointerType !== 'touch') this.setState({ cross: { ...this.point(e), touch: false } }) }
  save = (e: FormEvent) => {
    e.preventDefault()
    const who = this.state.ini.trim()
    if (!who) { this.setState({ nudge: true }); return }
    const me = { who, score: this.state.score }
    const top = [...this.state.top, me].sort((a, b) => b.score - a.score).slice(0, 5)
    saveBoard(top)
    this.setState({ top, mine: top.indexOf(me), mode: 'board', up: false })
  }

  render(): ReactNode {
    const { mode, up, r, score, ammo, of, d, falls, marks, cross, kick, top, mine, ini, nudge, played, bonus, hits } = this.state
    const L = levels[r], T = looks[r], n = r + 1, play = mode === 'play', idle = mode === 'idle'
    const wing = Math.floor(this.last / 130) % 2
    const buddy = idle ? 'buddy-0' : hits === 0 ? 'buddy-sad' : hits <= of / 2 ? 'buddy-1' : 'buddy-2'
    const count = hits === 0 ? 'Buddy came back with nothing. ' : `Buddy fetched ${hits} of ${of} ducks. `
    const size = { width: L.size, height: Math.round(L.size * 0.65) }
    const duckPic = 'left-[-9%] top-1/2 w-[118%] -translate-y-[51%]'
    const title = idle ? 'You found the ducks' : mode === 'ready' ? `Round ${n}` : mode === 'board' && (!played || mine >= 0) ? 'Leaderboard' : `${num(score)} points`
    const low = play && ammo < 4 ? '#FFC07A' : '#FFFFFF'
    return (
      <section aria-label="Duck game" onPointerDown={this.shot} onPointerMove={this.aim} onPointerLeave={() => this.setState({ cross: null })}
        className="relative h-[460px] w-full touch-manipulation select-none overflow-hidden rounded-[14px] text-[#12242E]"
        style={{ background: T.sky, cursor: play ? (cross && !cross.touch ? 'none' : 'crosshair') : 'default' }}>
        <div aria-hidden className="absolute right-[13%] h-[76px] w-[76px] rounded-full" style={{ top: 58 + r * 66, background: T.sun, boxShadow: `0 0 60px 18px ${T.glow}` }} />
        <Pic src={`world-${n}`} className="bottom-0 left-0 h-[300px] w-full object-cover object-top" />
        {d.map((b) => (
          <button key={b.id} type="button" aria-label="Duck" className="absolute cursor-[inherit]" style={{ left: `${b.x}%`, top: `${b.y}%`, ...size }}
            onPointerDown={() => { this.hitNow = this.tag(b.id) }}
            onClick={(e) => { if (e.detail === 0 && this.tag(b.id)) this.setState((q) => ({ ammo: q.ammo - 1 })) }}>
            <span aria-hidden className="absolute inset-0" style={{ transform: b.v > 0 ? undefined : 'scaleX(-1)' }}>
              <Pic src={(wing + b.id) % 2 ? 'duck-up' : 'duck-down'} className={duckPic} />
            </span>
          </button>
        ))}
        {falls.map((f) => (
          <div key={f.key} aria-hidden className="pointer-events-none absolute" style={{ left: `${f.x}%`, top: `${f.y}%`, ...size, transform: `rotate(${Math.round(f.a)}deg)${f.back ? ' scaleX(-1)' : ''}` }}>
            <Pic src="duck-hit" className={duckPic} />
          </div>
        ))}
        {/* Ducks pass behind the trees. Shots still count through the leaves. */}
        <Pic src={`pine-${n}`} className="bottom-11 left-[-2%] w-[clamp(118px,25%,246px)]" />
        <Pic src={`oak-${n}`} className="bottom-11 right-[-2%] w-[clamp(112px,24%,234px)]" />
        <div aria-hidden className="pointer-events-none absolute bottom-9 left-1/2 aspect-[354/223] w-[min(354px,70%)]" style={{ transform: up ? 'translateX(-50%)' : 'translate(-50%, 255px)', transition: 'transform 420ms cubic-bezier(.2,.9,.3,1)' }}>
          <Pic src={buddy} className="inset-0 h-full w-full" />
        </div>
        <Pic src={`grass-${n}`} className="bottom-[34px] left-0 h-[75px] w-full object-cover object-top" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-[41px]" style={{ background: T.hud }} />
        {marks.map((m) => (
          <svg key={m.id} aria-hidden viewBox="0 0 48 48" fill="none" strokeLinecap="round" className="pointer-events-none absolute -ml-6 -mt-6 h-12 w-12"
            style={{ left: `${m.x}%`, top: `${m.y}%`, opacity: m.out ? 0 : 1, transform: m.out ? 'scale(1.35)' : 'none', transition: 'opacity 600ms ease-out, transform 600ms ease-out' }}>
            {m.hit ? (['#12242E', '#FFD24A'] as const).map((c, i) => <path key={c} d="M24 3v9M24 36v9M3 24h9M36 24h9M9 9l6.5 6.5M32.5 32.5 39 39M39 9l-6.5 6.5M15.5 32.5 9 39" stroke={c} strokeWidth={i ? 4 : 7} />)
              : <><circle cx="24" cy="24" r="10" stroke="#12242E" strokeWidth="6" /><circle cx="24" cy="24" r="10" stroke="#FFF" strokeWidth="3" /><circle cx="24" cy="24" r="4" fill="#12242E" /></>}
          </svg>
        ))}
        {play && cross && (
          <svg aria-hidden viewBox="0 0 64 64" fill="none" strokeLinecap="round" className="pointer-events-none absolute -ml-8 -mt-8 h-16 w-16" style={{ left: `${cross.x}%`, top: `${cross.y}%`, transform: kick ? 'scale(.78)' : undefined }}>
            {([['#FFFFFF', 6], ['#12242E', 2.2]] as const).map(([c, w]) => <g key={c} stroke={c} strokeWidth={w}><circle cx="32" cy="32" r="19" /><path d="M32 4v17M32 43v17M4 32h17M43 32h17" /></g>)}
            <circle cx="32" cy="32" r="3" fill="#D8382B" />
          </svg>
        )}

        {(idle || mode === 'ready') && (
          <div className="absolute inset-x-0 top-0 flex flex-col items-center gap-2.5 px-5 pt-[26px] text-center">
            <h2 aria-live="polite" className="m-0 max-w-[calc(100%-92px)] text-[clamp(22px,5.6vw,34px)] font-bold leading-[1.1]">{title}</h2>
            <p className="m-0 max-w-[460px] text-[17px] font-medium leading-[1.45]">{idle ? 'Help Buddy out. Three rounds, three spare shots in each. Miss nothing for a bonus.' : count + (bonus ? 'Perfect round, bonus earned! ' : this.dry > 0 ? 'You ran out of shots. ' : '') + L.hint}</p>
            <div className="mt-1 flex flex-wrap justify-center gap-2.5">
              <button type="button" className={btn} onClick={() => this.begin(idle ? 0 : r, idle)}>{idle ? 'Start' : `Start round ${n}`}</button>
              {idle && <button type="button" className={`${btn} border-2 border-[#12242E] !bg-white !text-[#12242E]`} onClick={() => this.setState({ mode: 'board', up: false, played: false, mine: -1 })}>Leaderboard</button>}
            </div>
          </div>
        )}
        {mode === 'entry' && (
          <form onSubmit={this.save} className="absolute inset-x-0 top-0 flex flex-col items-center gap-2.5 px-5 pt-[26px] text-center">
            <h2 aria-live="polite" className="m-0 max-w-[calc(100%-80px)] text-[34px] font-bold leading-[1.1]">{title}</h2>
            <label htmlFor="duck-name" className="text-[17px] font-medium">You're number {rank(top, score)} on the leaderboard! What's your name?</label>
            <div className="mt-1 flex w-full max-w-[360px] justify-center gap-2">
              <input id="duck-name" value={ini} maxLength={10} placeholder="Type your name" aria-describedby="duck-hint" autoComplete="off" autoCorrect="off" spellCheck={false} enterKeyHint="done"
                onChange={(e) => this.setState({ nudge: false, ini: tidyName(e.target.value) })}
                className="min-h-[50px] min-w-0 flex-1 cursor-text select-text rounded-lg border-2 border-[#12242E] bg-white px-3.5 text-[19px] font-semibold text-[#121212]" />
              <button type="submit" className={btn}>Save</button>
            </div>
            <div id="duck-hint" aria-live="polite" className="text-[15px] font-medium">{nudge ? 'Type a name first, then press Save.' : ini.length >= 10 ? 'That is the most that fits.' : 'A name, nickname or initials. Up to 10 characters.'}</div>
          </form>
        )}
        {mode === 'board' && (
          <div className="absolute inset-0 flex items-center justify-center px-4 pb-[54px] pt-3.5">
            <div className="flex w-full max-w-[350px] flex-col gap-2.5 rounded-xl bg-white px-5 py-[18px] text-center">
              <h2 aria-live="polite" className="m-0 text-[24px] font-bold leading-tight">{title}</h2>
              <ol className="m-0 flex list-none flex-col p-0 tabular-nums leading-[1.4]">
                {top.map((q, i) => (
                  <li key={`${q.who}-${q.score}-${i}`} className={`flex gap-3.5 rounded-md px-2.5 py-1 ${i === mine ? 'bg-[#FFD66B] font-bold' : 'font-medium'}`}>
                    <span className="w-[18px] text-left">{i + 1}</span><span className="flex-1 text-left">{q.who}</span><span>{num(q.score)}</span>
                  </li>
                ))}
              </ol>
              <div className="text-[14px] text-[#55626A]">Scores are saved on this device for now.</div>
              <button type="button" className={btn} onClick={() => this.begin(0, true)}>{played ? 'Play again' : 'Start'}</button>
            </div>
          </div>
        )}

        <div className="pointer-events-none absolute inset-x-5 bottom-[11px] flex justify-between text-[clamp(14px,4vw,17px)] font-semibold leading-[1.2] tabular-nums text-white">
          <span>Round {n} of 3</span><span>{num(score)} points</span>
          <span className="flex items-center gap-2" style={{ color: low }}>
            <svg aria-hidden width="10" height="20" viewBox="0 0 10 20"><rect width="10" height="13" rx="2" fill={low} /><rect y="14.5" width="10" height="5.5" rx="1" fill="#B9BEC3" /></svg>
            {ammo} {ammo === 1 ? 'shot' : 'shots'}
          </span>
        </div>
        <button type="button" data-close onClick={this.props.onClose} aria-label="Close the game" className="btn absolute right-2.5 top-2.5 grid h-11 w-11 cursor-pointer place-items-center rounded-lg bg-[#12242E] text-white"><X aria-hidden size={22} /></button>
      </section>
    )
  }
}
