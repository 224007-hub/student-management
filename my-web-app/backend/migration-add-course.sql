-- Run once on a database that was created before the course column existed
ALTER TABLE students ADD COLUMN course TEXT NOT NULL DEFAULT '';
