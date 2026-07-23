ALTER TABLE users
    ADD COLUMN socials JSONB NOT NULL DEFAULT '{}'::jsonb,
    ADD COLUMN theme   JSONB NOT NULL DEFAULT '{}'::jsonb;
