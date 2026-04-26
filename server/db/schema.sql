CREATE TABLE releases (
  id           SERIAL PRIMARY KEY,
  name         VARCHAR(255)  NOT NULL,
  date         TIMESTAMPTZ   NOT NULL,
  additional_info TEXT,
  steps_state  JSONB         NOT NULL DEFAULT '{}',
  created_at   TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);
