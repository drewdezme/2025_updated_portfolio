-- ONE-TIME only for databases created before event_name existed.
-- Skip if you see: duplicate column name: event_name

ALTER TABLE race_entries ADD COLUMN event_name TEXT;
