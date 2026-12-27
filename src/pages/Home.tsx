import { lazy, Suspense, useState } from 'react'
import AskBox from '@/components/AskBox'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import Projects from '@/components/Projects'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { jobs, type AnswerId } from '@/data/site'
import { useSecretWord } from '@/lib/useSecretWord'
import { Link } from 'react-router-dom'

const DuckGame = lazy(() => import('@/game/DuckGame'))
const hill = 'far h-full w-full object-cover object-[52%_30%]'

export default function Home() {
  const [answer, setAnswer] = useState<AnswerId>('data')
  const [playing, setPlaying] = useState(false)
  const play = () => setPlaying(true)
  useSecretWord('duckhunt', play)
  const onAnswer = (id: AnswerId) => { setAnswer(id); if (id === 'duck') play() }

  return (
    <div className="page relative overflow-clip">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[url(/img/grain.png)] opacity-50" />
      <Header />
      <main id="top" className="wrap relative">
        <section className="relative flex flex-wrap items-start gap-[clamp(32px,5vw,64px)] pb-[clamp(210px,16vw,230px)] pt-[clamp(28px,6vw,76px)]">
          <div aria-hidden className="pointer-events-none absolute -bottom-[90px] left-1/2 -ml-[50vw] h-[500px] w-screen [mask-image:linear-gradient(#000_58%,transparent_98%)]">
            <img src="/img/hills-light.webp" alt="" className={`${hill} block dark:hidden`} />
            <img src="/img/hills-dark.webp" alt="" className={`${hill} hidden dark:block`} />
          </div>
          <div className="relative flex min-w-0 flex-[1_1_400px] flex-col gap-5 max-[480px]:basis-full">
            <h1 className="fade m-0 text-balance text-[clamp(38px,5vw,52px)] font-bold leading-[1.06] tracking-[-0.012em]">Hi, I'm Drew.<br />I build software that moves data.</h1>
            <p className="fade m-0 max-w-[480px] text-[20px] leading-[1.55] text-muted [animation-delay:.08s]">I'm a software engineer in Virginia. I like messy, manual work, because there's usually a good pipeline hiding in it.</p>
            <div className="fade mt-1.5 flex flex-wrap items-center gap-x-[22px] gap-y-2.5 [animation-delay:.16s]">
              <Button asChild className="text-[18px]"><Link to="/resume">Read my resume</Link></Button>
              <a href="#contact" className="py-3 font-semibold underline underline-offset-4">Email me</a>
            </div>
          </div>
          <AskBox current={answer} onAnswer={onAnswer} />
        </section>

        <Projects onAsk={onAnswer} />

        <section id="experience" className="flex flex-col gap-3 pb-[clamp(60px,8vw,104px)]">
          <h2 className="heading reveal mb-2">Where I've worked</h2>
          <div className="panel px-[clamp(20px,3.4vw,40px)] py-1.5">
            {jobs.map((j) => (
              <article key={j.title} className="reveal flex flex-wrap gap-x-10 gap-y-1 border-t border-line py-6 first:border-t-0">
                <div className="flex-[0_0_170px] pt-0.5 text-[17px] text-muted">{j.when}</div>
                <div className="flex min-w-0 max-w-[640px] flex-[1_1_320px] flex-col gap-1.5 max-[480px]:basis-full">
                  <h3 className="m-0 text-[21px] font-bold leading-[1.35]">{j.title}</h3>
                  <p className="m-0">{j.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="flex max-w-[720px] flex-col gap-4 pb-[clamp(260px,21vw,300px)]">
          <h2 className="heading reveal">Away from the keyboard</h2>
          <p className="reveal m-0 text-[20px]">
            I'm usually fishing for bass (my best is 6 lb 14 oz), losing an evening to Path of Exile, or being ignored by my dogs,{' '}
            <button type="button" onClick={play} className="inline cursor-[inherit] [-webkit-tap-highlight-color:transparent]">Buddy</button> and Ellie.
          </p>
        </section>
      </main>
      <Footer onFound={play} />

      <Dialog open={playing} onOpenChange={setPlaying}>
        <DialogContent onOpenAutoFocus={(e) => e.preventDefault()}>
          <DialogTitle className="sr-only">Duck game</DialogTitle>
          <Suspense fallback={<div className="h-[460px] rounded-[14px] bg-[#A9D6F0]" />}><DuckGame onClose={() => setPlaying(false)} /></Suspense>
        </DialogContent>
      </Dialog>
    </div>
  )
}
