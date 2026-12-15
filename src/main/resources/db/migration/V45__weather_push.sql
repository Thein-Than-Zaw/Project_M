CREATE TABLE weather_push_key (
    singleton BOOLEAN PRIMARY KEY CHECK (singleton),
    public_key TEXT NOT NULL,
    private_key BYTEA NOT NULL
);
CREATE TABLE weather_push_device (
    endpoint TEXT PRIMARY KEY,
    owner_id UUID NOT NULL REFERENCES app_user(id) ON DELETE CASCADE,
    pending UUID,
    next_attempt TIMESTAMPTZ
);
