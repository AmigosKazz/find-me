ALTER TABLE users
    ADD COLUMN profile_type  VARCHAR(30) NOT NULL DEFAULT 'CLASSIC',
    ADD COLUMN template_data JSONB       NOT NULL DEFAULT '{}'::jsonb;
