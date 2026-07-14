-- Email verification + Google OAuth support.
ALTER TABLE users
    ADD COLUMN email_verified               BOOLEAN     NOT NULL DEFAULT FALSE,
    ADD COLUMN verification_code            VARCHAR(10),
    ADD COLUMN verification_code_expires_at TIMESTAMPTZ,
    ADD COLUMN google_sub                   VARCHAR(255);

-- OAuth-only users have no local password.
ALTER TABLE users ALTER COLUMN password DROP NOT NULL;

CREATE UNIQUE INDEX idx_users_google_sub
    ON users (google_sub)
    WHERE google_sub IS NOT NULL;
