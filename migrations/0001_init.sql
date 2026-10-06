CREATE TABLE IF NOT EXISTS event_settings (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  event_name TEXT NOT NULL,
  registration_open INTEGER NOT NULL DEFAULT 1,
  registration_closed_at TEXT,
  participation_ack_text TEXT NOT NULL,
  classes_json TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS race_entries (
  id TEXT PRIMARY KEY,
  submit_id TEXT NOT NULL,
  event_name TEXT NOT NULL,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  class_name TEXT NOT NULL,
  fee_cents INTEGER NOT NULL,
  payment_status TEXT NOT NULL DEFAULT 'unpaid' CHECK (payment_status IN ('unpaid', 'paid')),
  late INTEGER NOT NULL DEFAULT 0,
  ack_text TEXT NOT NULL,
  ack_at TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_race_entries_submit_id ON race_entries (submit_id);
CREATE INDEX IF NOT EXISTS idx_race_entries_email ON race_entries (email);

INSERT OR IGNORE INTO event_settings (id, event_name, registration_open, participation_ack_text, classes_json)
VALUES (
  1,
  'IAM-RC Club Race',
  1,
  'I am 18 years of age or older. I understand that RC racing involves inherent risks of injury and property damage. I voluntarily assume those risks, agree to follow all safety rules, and release the club, track, and organizers from liability to the fullest extent permitted by law.',
  '["F1","Stock","2500kv Hardbody","Open/Mod","Novice"]'
);
