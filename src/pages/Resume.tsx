import { Button } from '@/components/ui/button'
import SubPage from '@/components/SubPage'
import { links } from '@/data/site'

export default function Resume() {
  return (
    <SubPage>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="heading">Resume</h1>
        <div className="flex flex-wrap gap-3">
          <Button asChild><a href={links.resumePdf} download>Download PDF</a></Button>
          <Button asChild variant="outline"><a href={links.resumePdf} target="_blank" rel="noreferrer">Open full size</a></Button>
        </div>
      </div>
      <a href={links.resumePdf} target="_blank" rel="noreferrer" className="panel glow mx-auto mt-8 block max-w-[860px] overflow-clip" aria-label="Open the resume PDF">
        <img src="/img/resume.webp" width={1445} height={1870} alt="One-page resume for Andrew Hernandez. The PDF has the full text." className="block h-auto w-full rounded-[13px]" />
      </a>
    </SubPage>
  )
}
