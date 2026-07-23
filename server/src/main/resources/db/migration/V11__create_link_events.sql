-- Analytics event stream: profile views and link clicks.
CREATE TABLE link_events (
    id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id      UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    link_id      UUID        REFERENCES links(id) ON DELETE SET NULL,
    type         VARCHAR(10) NOT NULL,
    visitor_hash VARCHAR(64) NOT NULL,
    country      VARCHAR(2),
    device       VARCHAR(20),
    browser      VARCHAR(40),
    referrer     VARCHAR(255),
    occurred_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_link_events_user_time ON link_events (user_id, occurred_at);
CREATE INDEX idx_link_events_link_time ON link_events (link_id, occurred_at);
CREATE INDEX idx_link_events_user_type_time ON link_events (user_id, type, occurred_at);
CREATE INDEX idx_link_events_visitor ON link_events (user_id, visitor_hash);
