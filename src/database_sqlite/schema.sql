-- =====================================================
-- Snippet + Log app schema (SQLite 3.38+)
-- Notes:
--   * ids are uuid v7, made in app code, stored as TEXT
--   * timestamps are ISO 8601 UTC text
--   * JSON is stored as TEXT, checked with json_valid()
--   * run PRAGMA foreign_keys = ON on every connection
-- =====================================================

PRAGMA foreign_keys = ON;

-- -----------------------------------------------------
-- types
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS types (
    id          TEXT PRIMARY KEY,
    created_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
    updated_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
    created_by  TEXT NOT NULL DEFAULT 'system',
    is_system   INTEGER NOT NULL DEFAULT 0 CHECK (is_system IN (0,1)),
    name        TEXT NOT NULL UNIQUE,
    properties  TEXT NOT NULL DEFAULT '{}' CHECK (json_valid(properties))
);

-- -----------------------------------------------------
-- tags
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS tags (
    id          TEXT PRIMARY KEY,
    created_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
    updated_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
    created_by  TEXT NOT NULL DEFAULT 'system',
    is_system   INTEGER NOT NULL DEFAULT 0 CHECK (is_system IN (0,1)),
    name        TEXT NOT NULL UNIQUE
);

-- -----------------------------------------------------
-- snippets
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS snippets (
    id             TEXT PRIMARY KEY,
    created_at     TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
    updated_at     TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
    created_by     TEXT NOT NULL DEFAULT 'system',
    is_system      INTEGER NOT NULL DEFAULT 0 CHECK (is_system IN (0,1)),
    type_id        TEXT NOT NULL REFERENCES types(id),
    snippet_html   TEXT NOT NULL,
    json_workflow  TEXT NOT NULL DEFAULT '{}' CHECK (json_valid(json_workflow))
);
CREATE INDEX IF NOT EXISTS idx_snippets_type ON snippets(type_id);

-- -----------------------------------------------------
-- logs
-- (no link to snippets; type and tags are copied by app code)
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS logs (
    id          TEXT PRIMARY KEY,
    created_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
    updated_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
    created_by  TEXT NOT NULL DEFAULT 'system',
    type_id     TEXT NOT NULL REFERENCES types(id),
    log_text    TEXT NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS idx_logs_type    ON logs(type_id);
CREATE INDEX IF NOT EXISTS idx_logs_created ON logs(created_at);

-- -----------------------------------------------------
-- tag <-> log mapping
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS tag_log_map (
    id          TEXT PRIMARY KEY,
    created_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
    updated_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
    created_by  TEXT NOT NULL DEFAULT 'system',
    tag_id      TEXT NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
    log_id      TEXT NOT NULL REFERENCES logs(id) ON DELETE CASCADE,
    properties  TEXT NOT NULL DEFAULT '{}' CHECK (json_valid(properties)),
    UNIQUE (tag_id, log_id)
);
CREATE INDEX IF NOT EXISTS idx_tag_log_log ON tag_log_map(log_id);

-- -----------------------------------------------------
-- tag <-> snippet mapping
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS tag_snippet_map (
    id          TEXT PRIMARY KEY,
    created_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
    updated_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
    created_by  TEXT NOT NULL DEFAULT 'system',
    tag_id      TEXT NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
    snippet_id  TEXT NOT NULL REFERENCES snippets(id) ON DELETE CASCADE,
    properties  TEXT NOT NULL DEFAULT '{}' CHECK (json_valid(properties)),
    UNIQUE (tag_id, snippet_id)
);
CREATE INDEX IF NOT EXISTS idx_tag_snippet_snippet ON tag_snippet_map(snippet_id);

-- -----------------------------------------------------
-- the todos (test table for workflows)
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS todos (
    id          TEXT PRIMARY KEY,
    created_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
    updated_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
    created_by  TEXT NOT NULL DEFAULT 'system',
    parent_id   TEXT REFERENCES todos(id) ON DELETE CASCADE,
    title       TEXT NOT NULL,
    status      TEXT NOT NULL DEFAULT 'todo'
                CHECK (status IN ('todo','in_progress','done'))
);
CREATE INDEX IF NOT EXISTS idx_todos_parent ON todos(parent_id);

