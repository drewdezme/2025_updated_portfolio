import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import ModeratorGate from '../../components/race/ModeratorGate'
import RacePageShell from '../../components/race/RacePageShell'
import {
  clearAllRegistrations,
  deleteRegistration,
  downloadRegistrationsCsv,
  fetchEntries,
  fetchRaceConfig,
  markSubmitPaid,
  markSubmitUnpaid,
  updateRaceSettings,
  type RaceConfig,
  type RaceEntry,
} from '../../lib/raceApi'
import { formatDollars } from '../../lib/racePricing'

type RegistrationGroup = {
  submitId: string
  eventName: string
  firstName: string
  lastName: string
  email: string
  phone: string
  classNames: string[]
  feeCents: number
  paymentStatus: 'paid' | 'unpaid' | 'partial'
  late: boolean
  createdAt: string
}

function groupRegistrations(entries: RaceEntry[]): RegistrationGroup[] {
  const map = new Map<string, RaceEntry[]>()
  for (const entry of entries) {
    const list = map.get(entry.submitId) ?? []
    list.push(entry)
    map.set(entry.submitId, list)
  }

  return [...map.values()]
    .map((rows) => {
      const first = rows[0]
      const paidCount = rows.filter((r) => r.paymentStatus === 'paid').length
      let paymentStatus: RegistrationGroup['paymentStatus'] = 'unpaid'
      if (paidCount === rows.length) paymentStatus = 'paid'
      else if (paidCount > 0) paymentStatus = 'partial'

      return {
        submitId: first.submitId,
        eventName: first.eventName,
        firstName: first.firstName,
        lastName: first.lastName,
        email: first.email,
        phone: first.phone,
        classNames: rows.map((r) => r.className).sort(),
        feeCents: first.feeCents,
        paymentStatus,
        late: rows.some((r) => r.late),
        createdAt: first.createdAt,
      }
    })
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

const RaceAdmin: React.FC = () => {
  return (
    <ModeratorGate title="Race organizer">
      <AdminPanel />
    </ModeratorGate>
  )
}

const AdminPanel: React.FC = () => {
  const [config, setConfig] = useState<RaceConfig | null>(null)
  const [eventTitle, setEventTitle] = useState('')
  const [entries, setEntries] = useState<RaceEntry[]>([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [savingTitle, setSavingTitle] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const [cfg, list] = await Promise.all([fetchRaceConfig(), fetchEntries()])
      setConfig(cfg)
      setEventTitle(cfg.eventName)
      setEntries(list)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const registrations = useMemo(() => groupRegistrations(entries), [entries])
  const classRowCount = entries.length

  const saveTitle = async () => {
    const title = eventTitle.trim()
    if (!title) {
      setError('Registration title cannot be empty.')
      return
    }
    setSavingTitle(true)
    setError('')
    try {
      const next = await updateRaceSettings({ eventName: title })
      setConfig(next)
      setEventTitle(next.eventName)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Save failed')
    } finally {
      setSavingTitle(false)
    }
  }

  const openRegistration = async () => {
    const title = eventTitle.trim()
    if (!title) {
      setError('Set a registration title before opening.')
      return
    }
    try {
      const next = await updateRaceSettings({ registrationOpen: true, eventName: title })
      setConfig(next)
      await load()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Update failed')
    }
  }

  const closeRegistration = async () => {
    if (!config?.registrationOpen) return
    try {
      const next = await updateRaceSettings({ registrationOpen: false })
      setConfig(next)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Update failed')
    }
  }

  const clearRegistrations = async () => {
    if (entries.length === 0) return
    const ok = confirm(
      'Delete ALL registrations from the list?\n\nDownload CSV first if you need a copy. This cannot be undone.'
    )
    if (!ok) return
    try {
      await clearAllRegistrations()
      setEntries([])
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Clear failed')
    }
  }

  const handlePaymentToggle = async (reg: RegistrationGroup) => {
    try {
      if (reg.paymentStatus === 'paid') {
        await markSubmitUnpaid(reg.submitId)
      } else {
        await markSubmitPaid(reg.submitId)
      }
      await load()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Update failed')
    }
  }

  const handleDeleteRegistration = async (reg: RegistrationGroup) => {
    const classes = reg.classNames.join(', ')
    if (!confirm(`Remove registration for ${reg.firstName} ${reg.lastName} (${classes})?`)) return
    try {
      await deleteRegistration(reg.submitId)
      await load()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Delete failed')
    }
  }

  const paymentLabel = (status: RegistrationGroup['paymentStatus']) => {
    if (status === 'paid') return 'paid'
    if (status === 'partial') return 'partial'
    return 'unpaid'
  }

  return (
    <RacePageShell title="Race organizer">
      <div className="space-y-6 max-w-6xl">
        <div className="bg-gray-900/40 border border-gray-800 rounded-lg p-5 space-y-3 max-w-xl">
          <label className="block text-sm text-gray-400">Registration title (shown to racers)</label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              value={eventTitle}
              onChange={(e) => setEventTitle(e.target.value)}
              placeholder="e.g. IAM-RC Club Race — April 12, 2026"
              className="flex-1 px-4 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-white"
            />
            <button
              type="button"
              className="btn-secondary text-sm shrink-0"
              onClick={saveTitle}
              disabled={savingTitle}
            >
              {savingTitle ? 'Saving…' : 'Save title'}
            </button>
          </div>
          <p className="text-xs text-gray-500">
            Racers see this name on the form. Each signup stores this title on their entries.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 items-center">
          <Link to="/race/qr" className="btn-secondary text-sm">
            QR poster
          </Link>
          <button
            type="button"
            className="btn-secondary text-sm"
            onClick={() => downloadRegistrationsCsv()}
          >
            Download CSV
          </button>
          {config?.registrationOpen ? (
            <button type="button" className="btn-primary text-sm" onClick={closeRegistration}>
              Close registration
            </button>
          ) : (
            <button type="button" className="btn-primary text-sm" onClick={openRegistration}>
              Open registration
            </button>
          )}
          <button
            type="button"
            className="btn-secondary text-sm"
            onClick={clearRegistrations}
            disabled={entries.length === 0}
          >
            Clear registrations
          </button>
          <button type="button" className="btn-secondary text-sm" onClick={load}>
            Refresh
          </button>
        </div>

        {config && (
          <p className="text-gray-400 text-sm">
            Registration is{' '}
            <span className={config.registrationOpen ? 'text-green-400' : 'text-amber-400'}>
              {config.registrationOpen ? 'open' : 'closed'}
            </span>
            {' · '}
            {registrations.length} registration{registrations.length !== 1 ? 's' : ''}
            {classRowCount > 0 && ` (${classRowCount} class entries for export)`}
          </p>
        )}

        {error && <p className="text-red-400 text-sm">{error}</p>}
        {loading && <p className="text-gray-400">Loading entries…</p>}

        {!loading && registrations.length === 0 && (
          <p className="text-gray-500">No registrations yet.</p>
        )}

        <div className="overflow-x-auto border border-gray-800 rounded-lg">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-900/80 text-gray-400">
              <tr>
                <th className="p-3">Event</th>
                <th className="p-3">Racer</th>
                <th className="p-3">Classes</th>
                <th className="p-3">Contact</th>
                <th className="p-3">Fee</th>
                <th className="p-3">Paid</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody className="text-gray-200 divide-y divide-gray-800">
              {registrations.map((reg) => (
                <tr key={reg.submitId} className="hover:bg-gray-900/30">
                  <td className="p-3 text-gray-400 max-w-[10rem] truncate" title={reg.eventName}>
                    {reg.eventName}
                  </td>
                  <td className="p-3 whitespace-nowrap">
                    {reg.firstName} {reg.lastName}
                    {reg.late && <span className="ml-2 text-xs text-amber-400">Late</span>}
                  </td>
                  <td className="p-3 text-gray-300">{reg.classNames.join(', ')}</td>
                  <td className="p-3 text-gray-400">
                    {reg.email ? <div>{reg.email}</div> : null}
                    {reg.phone ? <div>{reg.phone}</div> : null}
                    {!reg.email && !reg.phone && <span className="text-gray-600">—</span>}
                  </td>
                  <td className="p-3 whitespace-nowrap">{formatDollars(reg.feeCents)}</td>
                  <td className="p-3">
                    <button
                      type="button"
                      onClick={() => handlePaymentToggle(reg)}
                      className={
                        reg.paymentStatus === 'paid'
                          ? 'text-green-400 hover:underline'
                          : reg.paymentStatus === 'partial'
                            ? 'text-yellow-400 hover:underline'
                            : 'text-amber-400 hover:underline'
                      }
                    >
                      {paymentLabel(reg.paymentStatus)}
                    </button>
                  </td>
                  <td className="p-3">
                    <button
                      type="button"
                      className="text-red-400 hover:text-red-300 text-xs"
                      onClick={() => handleDeleteRegistration(reg)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </RacePageShell>
  )
}

export default RaceAdmin
