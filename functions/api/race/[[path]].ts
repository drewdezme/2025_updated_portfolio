import { DEFAULT_RACE_CLASSES } from '../../../shared/raceClasses.ts'

interface Env {
  DB: D1Database
  MODERATOR_SECRET: string
}

const ACTIVE_RACE_CLASSES: string[] = [...DEFAULT_RACE_CLASSES]

const FIRST_CLASS_CENTS = 1500
const ADDITIONAL_CLASS_CENTS = 500

function registrationFeeCents(classCount: number): number {
  if (!Number.isInteger(classCount) || classCount < 0) throw new Error('Invalid class count')
  if (classCount === 0) return 0
  return FIRST_CLASS_CENTS + (classCount - 1) * ADDITIONAL_CLASS_CENTS
}

function csvCell(value: string | number): string {
  const text = String(value)
  const safe = /^[\t\r\n]|^\s*[=+\-@]/u.test(text) ? `'${text}` : text
  return `"${safe.replace(/"/g, '""')}"`
}

function csv(rows: (string | number)[][]): string {
  return rows.map((row) => row.map(csvCell).join(',')).join('\r\n') + '\r\n'
}

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

function error(message: string, status: number): Response {
  return json({ error: message }, status)
}

function isModerator(request: Request, env: Env): boolean {
  const secret = env.MODERATOR_SECRET
  if (!secret) return false
  const auth = request.headers.get('Authorization') ?? ''
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : ''
  return token.length > 0 && token === secret
}

function requireModerator(request: Request, env: Env): Response | null {
  if (!env.MODERATOR_SECRET) {
    return error('Moderator access is not configured', 503)
  }
  if (!isModerator(request, env)) {
    return error('Unauthorized', 401)
  }
  return null
}

function pathKey(params: Record<string, string | string[] | undefined>): string {
  const raw = params.path
  if (Array.isArray(raw)) return raw.join('/')
  return raw ?? ''
}

function nowIso(): string {
  return new Date().toISOString()
}

function csvDownloadFilename(eventName: string): string {
  const slug =
    eventName
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 80) || 'registrations'
  return `${slug}-registrations.csv`
}

type SettingsRow = {
  event_name: string
  registration_open: number
  registration_closed_at: string | null
  participation_ack_text: string
  classes_json: string
}

async function loadSettings(db: D1Database): Promise<SettingsRow> {
  const row = await db.prepare('SELECT * FROM event_settings WHERE id = 1').first<SettingsRow>()
  if (!row) throw new Error('Event settings missing — run D1 migration')
  return row
}

function settingsToConfig(row: SettingsRow) {
  return {
    eventName: row.event_name,
    registrationOpen: row.registration_open === 1,
    participationAckText: row.participation_ack_text,
    classes: ACTIVE_RACE_CLASSES,
  }
}

type EntryRow = {
  id: string
  submit_id: string
  event_name: string
  first_name: string
  last_name: string
  email: string
  phone: string
  class_name: string
  fee_cents: number
  payment_status: 'unpaid' | 'paid'
  late: number
  ack_text: string
  ack_at: string
  created_at: string
  updated_at: string
}

function entryToJson(row: EntryRow) {
  return {
    id: row.id,
    submitId: row.submit_id,
    eventName: row.event_name ?? '',
    firstName: row.first_name,
    lastName: row.last_name,
    email: row.email,
    phone: row.phone,
    className: row.class_name,
    feeCents: row.fee_cents,
    paymentStatus: row.payment_status,
    late: row.late === 1,
    ackText: row.ack_text,
    ackAt: row.ack_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}

async function listEntries(db: D1Database): Promise<EntryRow[]> {
  const { results } = await db
    .prepare('SELECT * FROM race_entries ORDER BY created_at DESC, last_name ASC, first_name ASC, class_name ASC')
    .all<EntryRow>()
  return results ?? []
}

export const onRequest: PagesFunction<Env> = async (context) => {
  const { request, env, params } = context
  const method = request.method.toUpperCase()
  const segments = pathKey(params).split('/').filter(Boolean)

  try {
    if (method === 'GET' && segments.length === 0) {
      return error('Not found', 404)
    }

    if (method === 'GET' && segments[0] === 'config') {
      const settings = await loadSettings(env.DB)
      return json(settingsToConfig(settings))
    }

    if (method === 'POST' && segments[0] === 'register') {
      const body = (await request.json()) as {
        firstName?: string
        lastName?: string
        email?: string
        phone?: string
        classNames?: string[]
        ackAccepted?: boolean
      }

      const firstName = body.firstName?.trim() ?? ''
      const lastName = body.lastName?.trim() ?? ''
      const emailRaw = body.email?.trim().toLowerCase() ?? ''
      const phone = body.phone?.trim() ?? ''
      const classNames = [...new Set((body.classNames ?? []).map((c) => c.trim()).filter(Boolean))]

      if (!firstName || !lastName) return error('First and last name are required', 400)
      if (emailRaw && !emailRaw.includes('@')) return error('Email format is invalid', 400)
      const email = emailRaw
      if (classNames.length === 0) return error('Select at least one class', 400)
      if (!body.ackAccepted) return error('Participation acknowledgment is required', 400)

      const settings = await loadSettings(env.DB)
      const config = settingsToConfig(settings)
      const allowed = new Set(config.classes)
      for (const name of classNames) {
        if (!allowed.has(name)) return error(`Unknown class: ${name}`, 400)
      }

      const registrationOpen = settings.registration_open === 1
      if (!registrationOpen) {
        return error('Registration is closed. Contact the organizer at the track.', 403)
      }

      const registrationTitle = settings.event_name.trim()
      if (!registrationTitle) {
        return error('Registration is not open yet — the organizer must set an event title.', 403)
      }

      const ackText = settings.participation_ack_text
      const feeCents = registrationFeeCents(classNames.length)
      const submitId = crypto.randomUUID()
      const timestamp = nowIso()

      const statements = classNames.map((className) =>
        env.DB.prepare(
          `INSERT INTO race_entries (
            id, submit_id, event_name, first_name, last_name, email, phone, class_name,
            fee_cents, payment_status, late, ack_text, ack_at, created_at, updated_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'unpaid', 0, ?, ?, ?, ?)`
        ).bind(
          crypto.randomUUID(),
          submitId,
          registrationTitle,
          firstName,
          lastName,
          email,
          phone,
          className,
          feeCents,
          ackText,
          timestamp,
          timestamp,
          timestamp
        )
      )

      await env.DB.batch(statements)
      return json({ submitId, feeCents, eventName: registrationTitle })
    }

    if (method === 'GET' && segments[0] === 'entries') {
      const denied = requireModerator(request, env)
      if (denied) return denied
      const rows = await listEntries(env.DB)
      return json(rows.map(entryToJson))
    }

    if (method === 'PATCH' && segments[0] === 'entries' && segments[1]) {
      const denied = requireModerator(request, env)
      if (denied) return denied
      const id = segments[1]
      const body = (await request.json()) as Partial<{
        firstName: string
        lastName: string
        email: string
        phone: string
        className: string
        paymentStatus: 'unpaid' | 'paid'
      }>

      const existing = await env.DB.prepare('SELECT * FROM race_entries WHERE id = ?').bind(id).first<EntryRow>()
      if (!existing) return error('Entry not found', 404)

      const settings = await loadSettings(env.DB)
      const config = settingsToConfig(settings)
      if (body.className !== undefined && !config.classes.includes(body.className.trim())) {
        return error('Unknown class', 400)
      }

      const updated = {
        first_name: body.firstName?.trim() ?? existing.first_name,
        last_name: body.lastName?.trim() ?? existing.last_name,
        email: body.email?.trim().toLowerCase() ?? existing.email,
        phone: body.phone?.trim() ?? existing.phone,
        class_name: body.className?.trim() ?? existing.class_name,
        payment_status: body.paymentStatus ?? existing.payment_status,
        updated_at: nowIso(),
      }

      await env.DB.prepare(
        `UPDATE race_entries SET first_name = ?, last_name = ?, email = ?, phone = ?, class_name = ?, payment_status = ?, updated_at = ? WHERE id = ?`
      )
        .bind(
          updated.first_name,
          updated.last_name,
          updated.email,
          updated.phone,
          updated.class_name,
          updated.payment_status,
          updated.updated_at,
          id
        )
        .run()

      const row = await env.DB.prepare('SELECT * FROM race_entries WHERE id = ?').bind(id).first<EntryRow>()
      return json(entryToJson(row!))
    }

    if (method === 'DELETE' && segments[0] === 'entries' && segments[1]) {
      const denied = requireModerator(request, env)
      if (denied) return denied
      await env.DB.prepare('DELETE FROM race_entries WHERE id = ?').bind(segments[1]).run()
      return new Response(null, { status: 204 })
    }

    if (method === 'POST' && segments[0] === 'submissions' && segments[2] === 'paid' && segments[1]) {
      const denied = requireModerator(request, env)
      if (denied) return denied
      const submitId = segments[1]
      const ts = nowIso()
      await env.DB.prepare(
        `UPDATE race_entries SET payment_status = 'paid', updated_at = ? WHERE submit_id = ?`
      )
        .bind(ts, submitId)
        .run()
      return json({ ok: true })
    }

    if (method === 'POST' && segments[0] === 'submissions' && segments[2] === 'unpaid' && segments[1]) {
      const denied = requireModerator(request, env)
      if (denied) return denied
      const submitId = segments[1]
      const ts = nowIso()
      await env.DB.prepare(
        `UPDATE race_entries SET payment_status = 'unpaid', updated_at = ? WHERE submit_id = ?`
      )
        .bind(ts, submitId)
        .run()
      return json({ ok: true })
    }

    if (method === 'DELETE' && segments[0] === 'submissions' && segments[1]) {
      const denied = requireModerator(request, env)
      if (denied) return denied
      await env.DB.prepare('DELETE FROM race_entries WHERE submit_id = ?').bind(segments[1]).run()
      return new Response(null, { status: 204 })
    }

    if (method === 'POST' && segments[0] === 'settings') {
      const denied = requireModerator(request, env)
      if (denied) return denied
      const body = (await request.json()) as {
        registrationOpen?: boolean
        eventName?: string
        participationAckText?: string
      }
      const current = await loadSettings(env.DB)
      let eventName = body.eventName?.trim() || current.event_name
      const participationAckText = body.participationAckText?.trim() || current.participation_ack_text
      let registrationOpen = current.registration_open
      let closedAt = current.registration_closed_at

      if (typeof body.registrationOpen === 'boolean') {
        if (body.registrationOpen) {
          const title = body.eventName?.trim() || current.event_name.trim()
          if (!title) {
            return error('Set a registration title before opening registration.', 400)
          }
          eventName = title
          registrationOpen = 1
          closedAt = null
        } else {
          registrationOpen = 0
          closedAt = nowIso()
        }
      }

      await env.DB.prepare(
        `UPDATE event_settings SET event_name = ?, registration_open = ?, registration_closed_at = ?, participation_ack_text = ? WHERE id = 1`
      )
        .bind(eventName, registrationOpen, closedAt, participationAckText)
        .run()
      const settings = await loadSettings(env.DB)
      return json(settingsToConfig(settings))
    }

    if (method === 'POST' && segments[0] === 'clear') {
      const denied = requireModerator(request, env)
      if (denied) return denied
      await env.DB.prepare('DELETE FROM race_entries').run()
      return json({ ok: true })
    }

    if (method === 'GET' && segments[0] === 'export' && segments[1] === 'registrations.csv') {
      const denied = requireModerator(request, env)
      if (denied) return denied
      const settings = await loadSettings(env.DB)
      const rows = await listEntries(env.DB)
      const title = settings.event_name.trim() || rows[0]?.event_name?.trim() || 'registrations'
      const downloadName = csvDownloadFilename(title)
      const data = rows.map((r) => [r.first_name, r.last_name, r.class_name])
      const file = csv([['FirstName', 'LastName', 'ClassName'], ...data])
      return new Response(file, {
        headers: {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': `attachment; filename="${downloadName}"`,
        },
      })
    }

    return error('Not found', 404)
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Server error'
    return error(message, 500)
  }
}
