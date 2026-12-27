import { Link } from 'react-router-dom'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/lib/theme'

export default function Header() {
  const { dark, flip } = useTheme()
  return (
    <header className="wrap relative flex items-center justify-between gap-3 py-[18px]">
      <Link to="/" className="py-2 text-[21px] font-bold">Drew Hernandez</Link>
      <nav aria-label="Main" className="flex items-center gap-x-[clamp(8px,2.4vw,30px)] text-[17px] font-medium">
        <Link to="/#work" className="nav-link hidden py-2.5 sm:block">Work</Link>
        <Link to="/#experience" className="nav-link hidden py-2.5 sm:block">Experience</Link>
        <Link to="/#about" className="nav-link hidden py-2.5 sm:block">About</Link>
        <Link to="/resume" className="link py-2.5">Resume</Link>
        <button type="button" onClick={flip} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} className="btn grid h-11 w-11 place-items-center rounded-lg">
          {dark ? <Sun aria-hidden size={23} /> : <Moon aria-hidden size={23} />}
        </button>
      </nav>
    </header>
  )
}
