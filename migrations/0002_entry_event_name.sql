-- Backfill event_name on existing rows (safe to re-run).
-- Fresh DBs from 0001_init.sql already have event_name on race_entries.
-- If you still need the column on an OLD database, run 0002_add_event_name_column.sql once first.

UPDATE race_entries
SET event_name = (SELECT event_name FROM event_settings WHERE id = 1)
WHERE event_name IS NULL OR event_name = '';
