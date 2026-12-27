import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { email, links } from '@/data/site'

const bar = 'py-3 underline underline-offset-[5px]'

export default function Footer({ onFound }: { onFound?: () => void }) {
  const [label, setLabel] = useState('Copy my email')
  const copy = async () => {
    try { await navigator.clipboard.writeText(email); setLabel('Copied') } catch { setLabel('Select it below') }
    setTimeout(() => setLabel('Copy my email'), 2500)
  }
  return (
    <footer id="contact" className="relative bg-night text-[#F2F2F2] [--accent:#F2C14E]">
      <div className="pointer-events-none absolute inset-x-0 -top-[190px] h-[440px] overflow-clip [mask-image:linear-gradient(#000_55%,transparent_98%)]">
        {/* Lined up on one tree, so it stays in view at every screen width */}
        <div className="near absolute left-[calc((100vw-max(100vw,1268px))*.71)] top-0 aspect-[2160/750] w-[max(100vw,1268px)]">
          <img src="/img/hills-foot.webp" alt="" draggable={false} loading="lazy" className="block h-full w-full" />
          {onFound && <button type="button" onClick={onFound} aria-label="Buddy" className="pointer-events-auto absolute left-[71.25%] top-[33.1%] -ml-[22px] -mt-[22px] h-11 w-11 cursor-default [-webkit-tap-highlight-color:transparent]" />}
        </div>
      </div>
      <div className="wrap pointer-events-none relative flex flex-col items-start gap-6 pb-28 pt-[clamp(84px,9vw,124px)] [&>*]:pointer-events-auto">
        <h2 className="m-0 max-w-[640px] text-balance text-[clamp(34px,4.6vw,56px)] font-bold leading-[1.06] tracking-[-0.012em]">Want to talk about data, tools or RC cars?</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Button asChild variant="night" size="lg"><a href={`mailto:${email}`}>Email me</a></Button>
          <Button variant="nightOutline" size="lg" onClick={copy}>{label}</Button>
        </div>
        <div className="text-[17px] text-[#C3C9CE] [overflow-wrap:anywhere]">{email}</div>
        <span role="status" className="sr-only">{label === 'Copied' ? 'Email address copied' : ''}</span>
      </div>
      <div className="relative bg-night">
        <img src="/img/grass-night.webp" alt="" loading="lazy" className="sway pointer-events-none absolute -left-[1%] bottom-[calc(100%-2px)] h-[84px] w-[102%] max-w-none object-cover object-top" />
        <div className="wrap relative flex min-h-[66px] flex-wrap items-center justify-between gap-x-6 py-2 text-[17px]">
          <div className="flex flex-wrap gap-x-6">
            <a href={links.github} className={bar}>GitHub</a>
            <a href={links.linkedin} className={bar}>LinkedIn</a>
            <Link to="/resume" className={bar}>Resume</Link>
            <Link to="/blog" className={bar}>Blog</Link>
          </div>
          <button type="button" className={bar} onClick={() => window.scrollTo({ top: 0 })}>Back to top</button>
        </div>
      </div>
    </footer>
  )
}
