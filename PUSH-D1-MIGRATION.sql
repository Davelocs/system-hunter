-- Run once in the existing SYSTEM D1 database.
CREATE TABLE IF NOT EXISTS push_subscriptions (
  id TEXT PRIMARY KEY,
  endpoint TEXT NOT NULL,
  p256dh TEXT NOT NULL,
  auth TEXT NOT NULL,
  morning_time TEXT NOT NULL DEFAULT '06:00',
  evening_time TEXT NOT NULL DEFAULT '21:00',
  enabled INTEGER NOT NULL DEFAULT 1,
  last_morning_date TEXT,
  last_evening_date TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE UNIQUE INDEX IF NOT EXISTS idx_push_subscriptions_endpoint
ON push_subscriptions(endpoint);
