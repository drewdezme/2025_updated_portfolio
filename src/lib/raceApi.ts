const MODERATOR_STORAGE_KEY = 'race_moderator_secret'

export function getModeratorSecret(): string | null {
  return sessionStorage.getItem(MODERATOR_STORAGE_KEY)
}

export function setModeratorSecret(secret: string): void {
  sessionStorage.setItem(MODERATOR_STORAGE_KEY, secret)
}

export function clearModeratorSecret(): void {
  sessionStorage.removeItem(MODERATOR_STORAGE_KEY)
}

function authHeaders(): HeadersInit {
  const secret = getModeratorSecret()
  return secret ? { Authorization: `Bearer ${secret}` } : {}
}

async function parseJson<T>(response: Response): Promise<T> {
  const data = (await response.json()) as T & { error?: string }
  if (!response.ok) {
    throw new Error(typeof data.error === 'string' ? data.error : 'Request failed')
  }
  return data
}

export interface RaceConfig {
  eventName: string
  registrationOpen: boolean
  participationAckText: string
  classes: string[]
}

export interface RaceEntry {
  id: string
  submitId: string
  eventName: string
  firstName: string
  lastName: string
  email: string
  phone: string
  className: string
  feeCents: number
  paymentStatus: 'unpaid' | 'paid'
  late: boolean
  ackText: string
  ackAt: string
  createdAt: string
  updatedAt: string
}

export interface RegisterPayload {
  firstName: string
  lastName: string
  email: string
  phone: string
  classNames: string[]
  ackAccepted: boolean
}

export async function fetchRaceConfig(): Promise<RaceConfig> {
  const response = await fetch('/api/race/config')
  return parseJson<RaceConfig>(response)
}

export async function submitRegistration(
  payload: RegisterPayload
): Promise<{ submitId: string; feeCents: number; eventName: string }> {
  const response = await fetch('/api/race/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  return parseJson(response)
}

export async function fetchEntries(): Promise<RaceEntry[]> {
  const response = await fetch('/api/race/entries', { headers: authHeaders() })
  return parseJson<RaceEntry[]>(response)
}

export async function updateEntry(
  id: string,
  patch: Partial<Pick<RaceEntry, 'firstName' | 'lastName' | 'email' | 'phone' | 'className' | 'paymentStatus'>>
): Promise<RaceEntry> {
  const response = await fetch(`/api/race/entries/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: JSON.stringify(patch),
  })
  return parseJson<RaceEntry>(response)
}

export async function deleteRegistration(submitId: string): Promise<void> {
  const response = await fetch(`/api/race/submissions/${submitId}`, {
    method: 'DELETE',
    headers: authHeaders(),
  })
  if (!response.ok) {
    const data = (await response.json()) as { error?: string }
    throw new Error(data.error ?? 'Delete failed')
  }
}

export async function markSubmitPaid(submitId: string): Promise<void> {
  const response = await fetch(`/api/race/submissions/${submitId}/paid`, {
    method: 'POST',
    headers: authHeaders(),
  })
  if (!response.ok) {
    const data = (await response.json()) as { error?: string }
    throw new Error(data.error ?? 'Update failed')
  }
}

export async function markSubmitUnpaid(submitId: string): Promise<void> {
  const response = await fetch(`/api/race/submissions/${submitId}/unpaid`, {
    method: 'POST',
    headers: authHeaders(),
  })
  if (!response.ok) {
    const data = (await response.json()) as { error?: string }
    throw new Error(data.error ?? 'Update failed')
  }
}

export async function updateRaceSettings(settings: {
  registrationOpen?: boolean
  eventName?: string
  participationAckText?: string
}): Promise<RaceConfig> {
  const response = await fetch('/api/race/settings', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: JSON.stringify(settings),
  })
  return parseJson<RaceConfig>(response)
}

function filenameFromContentDisposition(header: string | null): string | null {
  if (!header) return null
  const quoted = /filename="([^"]+)"/i.exec(header)
  if (quoted?.[1]) return quoted[1]
  const plain = /filename=([^;\n]+)/i.exec(header)
  return plain?.[1]?.trim().replace(/^"|"$/g, '') ?? null
}

export async function downloadRegistrationsCsv(): Promise<void> {
  const response = await fetch('/api/race/export/registrations.csv', { headers: authHeaders() })
  if (!response.ok) {
    const data = (await response.json()) as { error?: string }
    throw new Error(data.error ?? 'Export failed')
  }
  const blob = await response.blob()
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download =
    filenameFromContentDisposition(response.headers.get('Content-Disposition')) ??
    'registrations.csv'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

export async function clearAllRegistrations(): Promise<void> {
  const response = await fetch('/api/race/clear', {
    method: 'POST',
    headers: authHeaders(),
  })
  if (!response.ok) {
    const data = (await response.json()) as { error?: string }
    throw new Error(data.error ?? 'Clear failed')
  }
}

export async function verifyModeratorSecret(secret: string): Promise<boolean> {
  const response = await fetch('/api/race/entries', {
    headers: { Authorization: `Bearer ${secret}` },
  })
  return response.ok
}

export function raceRegisterUrl(): string {
  const fromEnv = import.meta.env.VITE_RACE_REGISTER_URL as string | undefined
  if (fromEnv?.trim()) return fromEnv.trim()
  if (typeof window !== 'undefined') {
    return `${window.location.origin}/race/register`
  }
  return 'https://drewdez.me/race/register'
}
