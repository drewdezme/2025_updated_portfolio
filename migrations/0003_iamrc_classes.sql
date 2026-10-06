-- Replace sample buggy classes with IAM-RC on-road classes (safe to re-run).
UPDATE event_settings
SET classes_json = '["F1","Stock","2500kv Hardbody","Open/Mod","Novice"]'
WHERE id = 1;
