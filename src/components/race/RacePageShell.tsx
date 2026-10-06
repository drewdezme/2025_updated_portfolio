import React from 'react'
import { Link } from 'react-router-dom'
import BackgroundPattern from '../BackgroundPattern'

interface RacePageShellProps {
  children: React.ReactNode
  title?: string
  subtitle?: string
}

const RacePageShell: React.FC<RacePageShellProps> = ({ children, title, subtitle }) => {
  return (
    <div className="min-h-screen hero-gradient relative overflow-hidden">
      <BackgroundPattern />
      <div className="container-max section-padding py-10 md:py-14 relative z-10 max-w-4xl mx-auto">
        <Link
          to="/"
          className="inline-flex text-sm text-gray-400 hover:text-white transition-colors mb-6"
        >
          ← drewdez.me
        </Link>
        {title && (
          <header className="mb-8 text-center md:text-left">
            <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">{title}</h1>
            {subtitle && (
              <p className="mt-2 text-gray-400 text-base md:text-lg max-w-2xl">{subtitle}</p>
            )}
          </header>
        )}
        {children}
      </div>
    </div>
  )
}

export default RacePageShell
