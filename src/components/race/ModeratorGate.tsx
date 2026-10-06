import React, { useEffect, useState } from 'react'
import {
  clearModeratorSecret,
  getModeratorSecret,
  setModeratorSecret,
  verifyModeratorSecret,
} from '../../lib/raceApi'

interface ModeratorGateProps {
  children: React.ReactNode
  title?: string
}

const ModeratorGate: React.FC<ModeratorGateProps> = ({
  children,
  title = 'Organizer access',
}) => {
  const [secret, setSecret] = useState('')
  const [unlocked, setUnlocked] = useState(false)
  const [checking, setChecking] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const stored = getModeratorSecret()
    if (!stored) {
      setChecking(false)
      return
    }
    verifyModeratorSecret(stored)
      .then((ok) => {
        setUnlocked(ok)
        if (!ok) clearModeratorSecret()
      })
      .finally(() => setChecking(false))
  }, [])

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    const trimmed = secret.trim()
    if (!trimmed) return
    const ok = await verifyModeratorSecret(trimmed)
    if (!ok) {
      setError('Invalid organizer code.')
      return
    }
    setModeratorSecret(trimmed)
    setUnlocked(true)
  }

  if (checking) {
    return (
      <div className="min-h-screen hero-gradient flex items-center justify-center text-gray-300">
        Checking access…
      </div>
    )
  }

  if (!unlocked) {
    return (
      <div className="min-h-screen hero-gradient relative overflow-hidden">
        <div className="container-max section-padding py-20 max-w-md mx-auto relative z-10">
          <h1 className="text-2xl font-bold text-white mb-2">{title}</h1>
          <p className="text-gray-400 text-sm mb-6">Enter the organizer code to continue.</p>
          <form onSubmit={handleUnlock} className="space-y-4">
            <input
              type="password"
              autoComplete="off"
              value={secret}
              onChange={(e) => setSecret(e.target.value)}
              className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white"
              placeholder="Organizer code"
            />
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button type="submit" className="btn-primary w-full justify-center">
              Unlock
            </button>
          </form>
        </div>
      </div>
    )
  }

  return <>{children}</>
}

export default ModeratorGate
