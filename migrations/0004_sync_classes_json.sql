-- Optional: keep D1 classes_json in sync with shared/raceClasses.ts (API uses shared file at runtime).
UPDATE event_settings
SET classes_json = '["F1","Stock","2500kv Hardbody","Open Mod A","Open Mod B","Novice","Open/mod"]'
WHERE id = 1;
