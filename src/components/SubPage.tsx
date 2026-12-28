import type { ReactNode } from 'react'
import Footer from '@/components/Footer'
import Header from '@/components/Header'

export default function SubPage({ children }: { children: ReactNode }) {
  return (
    <div className="page relative overflow-clip">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[url(/img/grain.png)] opacity-50" />
      <Header />
      <main className="wrap relative min-h-[60vh] pb-[280px] pt-[clamp(28px,5vw,56px)]">{children}</main>
      <Footer />
    </div>
  )
}
