import React, { useEffect, useMemo, useState } from 'react'
import RacePageShell from '../../components/race/RacePageShell'
import { fetchRaceConfig, submitRegistration, type RaceConfig } from '../../lib/raceApi'
import {
  formatDollars,
  PAY_AT_SHOP_NOTICE,
  PRICING_ROWS,
  registrationFeeCents,
} from '../../lib/racePricing'

const inputClass =
  'w-full px-4 py-2.5 bg-black-950/60 border border-gray-700/80 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-500/60 focus:border-gray-500 transition-shadow'

const RaceRegister: React.FC = () => {
  const [config, setConfig] = useState<RaceConfig | null>(null)
  const [loadError, setLoadError] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [selectedClasses, setSelectedClasses] = useState<string[]>([])
  const [ackAccepted, setAckAccepted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [success, setSuccess] = useState<{ feeCents: number; eventName: string } | null>(null)

  useEffect(() => {
    fetchRaceConfig()
      .then(setConfig)
      .catch((e) => setLoadError(e instanceof Error ? e.message : 'Could not load event'))
  }, [])

  const feeCents = useMemo(
    () => (selectedClasses.length ? registrationFeeCents(selectedClasses.length) : 0),
    [selectedClasses.length]
  )

  const toggleClass = (name: string) => {
    setSelectedClasses((prev) =>
      prev.includes(name) ? prev.filter((c) => c !== name) : [...prev, name]
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitError('')
    setSubmitting(true)
    try {
      const result = await submitRegistration({
        firstName,
        lastName,
        email,
        phone,
        classNames: selectedClasses,
        ackAccepted,
      })
      setSuccess({ feeCents: result.feeCents, eventName: result.eventName })
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Registration failed')
    } finally {
      setSubmitting(false)
    }
  }

  if (loadError) {
    return (
      <RacePageShell title="Race registration">
        <p className="text-red-400 text-center">{loadError}</p>
      </RacePageShell>
    )
  }

  if (!config) {
    return (
      <RacePageShell title="Race registration">
        <p className="text-gray-400 text-center">Loading…</p>
      </RacePageShell>
    )
  }

  if (success) {
    return (
      <RacePageShell title="You're registered" subtitle={success.eventName}>
        <div className="max-w-lg mx-auto rounded-2xl border border-gray-700/60 bg-gray-900/40 backdrop-blur-sm p-8 space-y-5 text-center">
          <div className="w-14 h-14 mx-auto rounded-full bg-green-500/15 border border-green-500/40 flex items-center justify-center text-green-400 text-2xl">
            ✓
          </div>
          <p className="text-gray-200">
            Estimated total:{' '}
            <strong className="text-white text-xl">{formatDollars(success.feeCents)}</strong>
          </p>
          <p className="text-sm text-amber-100/90 border border-amber-500/25 bg-amber-950/30 rounded-xl p-4 leading-relaxed">
            {PAY_AT_SHOP_NOTICE}
          </p>
        </div>
      </RacePageShell>
    )
  }

  const formOpen = config.registrationOpen && config.eventName.trim().length > 0

  return (
    <RacePageShell
      title={config.eventName.trim() || 'Race registration'}
      subtitle="Select your classes below. Pay at the hobby shop on race day."
    >
      <div className="grid lg:grid-cols-5 gap-6 lg:gap-8">
        <aside className="lg:col-span-2 space-y-4">
          <div className="rounded-2xl border border-gray-700/50 bg-gray-900/35 backdrop-blur-sm p-6 shadow-xl shadow-black/20">
            <h2 className="text-lg font-semibold text-white mb-1">Registration fees</h2>
            <p className="text-sm text-gray-400 mb-4">First class $15 · +$5 each additional</p>
            <ul className="space-y-1.5 text-sm">
              {PRICING_ROWS.map((row) => (
                <li
                  key={row.classes}
                  className="flex justify-between text-gray-300 border-b border-gray-800/80 pb-1.5 last:border-0"
                >
                  <span>
                    {row.classes} class{row.classes > 1 ? 'es' : ''}
                  </span>
                  <span className="text-white font-medium">${row.dollars}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="text-sm text-amber-100/85 leading-relaxed rounded-xl border border-amber-500/20 bg-amber-950/25 px-4 py-3">
            {PAY_AT_SHOP_NOTICE}
          </p>
        </aside>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-3 rounded-2xl border border-gray-700/50 bg-gray-900/35 backdrop-blur-sm p-6 md:p-8 shadow-xl shadow-black/20 space-y-5"
        >
          {!config.registrationOpen && (
            <p className="text-red-400 font-medium text-sm">Registration is currently closed.</p>
          )}
          {config.registrationOpen && !config.eventName.trim() && (
            <p className="text-amber-400 font-medium text-sm">
              Registration is not open yet — waiting for the organizer to set an event title.
            </p>
          )}

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">First name *</label>
              <input
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className={inputClass}
                autoComplete="given-name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Last name *</label>
              <input
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className={inputClass}
                autoComplete="family-name"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Email <span className="text-gray-500 font-normal">(optional)</span>
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
                autoComplete="email"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Phone <span className="text-gray-500 font-normal">(optional)</span>
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={inputClass}
                autoComplete="tel"
                placeholder="555-0100"
              />
            </div>
          </div>

          <fieldset className="space-y-3">
            <legend className="text-sm font-medium text-gray-300">Classes *</legend>
            <div className="grid sm:grid-cols-2 gap-2" role="group" aria-label="Select classes">
              {config.classes.map((name) => {
                const selected = selectedClasses.includes(name)
                return (
                  <button
                    key={name}
                    type="button"
                    aria-pressed={selected}
                    disabled={!formOpen}
                    onClick={() => toggleClass(name)}
                    className={`w-full text-left rounded-xl border px-3 py-2.5 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500/60 ${
                      selected
                        ? 'border-gray-400/70 bg-gray-800/50 text-white ring-1 ring-gray-500/30'
                        : 'border-gray-800/80 bg-black-950/30 text-gray-300 hover:border-gray-600 hover:bg-gray-900/40'
                    } disabled:opacity-50 disabled:pointer-events-none`}
                  >
                    <span className="leading-snug">{name}</span>
                  </button>
                )
              })}
            </div>
          </fieldset>

          {selectedClasses.length > 0 && (
            <div className="rounded-xl bg-gray-800/40 border border-gray-700/50 px-4 py-3 flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-gray-400 text-sm">Estimated total</span>
              <span className="text-white text-lg font-semibold">
                {formatDollars(feeCents)}{' '}
                <span className="text-gray-500 text-sm font-normal">· pay at shop</span>
              </span>
            </div>
          )}

          <label
            className={`flex items-start gap-3 rounded-xl border border-gray-700/50 bg-black-950/25 p-4 text-sm text-gray-300 leading-relaxed cursor-pointer ${
              !formOpen ? 'opacity-50 pointer-events-none' : ''
            }`}
          >
            <input
              type="checkbox"
              checked={ackAccepted}
              onChange={(e) => setAckAccepted(e.target.checked)}
              disabled={!formOpen}
              className="mt-0.5 rounded border-gray-600 shrink-0"
            />
            <span>{config.participationAckText}</span>
          </label>

          {submitError && (
            <p className="text-red-400 text-sm bg-red-950/30 border border-red-500/30 rounded-lg px-3 py-2">
              {submitError}
            </p>
          )}

          <button
            type="submit"
            disabled={!formOpen || submitting || !ackAccepted || selectedClasses.length === 0}
            className="btn-primary w-full justify-center py-3.5 text-base disabled:opacity-50"
          >
            {submitting ? 'Submitting…' : 'Complete registration'}
          </button>
        </form>
      </div>
    </RacePageShell>
  )
}

export default RaceRegister
