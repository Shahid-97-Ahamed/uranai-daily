-- Run this once in pgAdmin (Query Tool) or the Neon SQL Editor.
-- One row = one omikuji draw by one visitor on one day.
CREATE TABLE IF NOT EXISTS omikuji_draws (
  id          SERIAL PRIMARY KEY,
  visitor_id  UUID        NOT NULL,
  draw_date   DATE        NOT NULL,
  result      TEXT        NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (visitor_id, draw_date)  -- only one draw per visitor per day
);
