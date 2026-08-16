pub const CREATE_SCHEMA_SQL: &str = r#"
PRAGMA journal_mode = WAL;
PRAGMA synchronous = NORMAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS monitored_repos (
    id TEXT PRIMARY KEY,
    owner TEXT NOT NULL,
    repo_name TEXT NOT NULL,
    encrypted_github_token TEXT NOT NULL,
    auto_label_enabled INTEGER DEFAULT 1,
    is_active INTEGER DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS triage_items (
    id TEXT PRIMARY KEY,
    repo_id TEXT NOT NULL REFERENCES monitored_repos(id) ON DELETE CASCADE,
    number INTEGER NOT NULL,
    item_type TEXT CHECK(item_type IN ('issue', 'pull_request')) NOT NULL,
    title TEXT NOT NULL,
    body_markdown TEXT NOT NULL,
    author_username TEXT NOT NULL,
    state TEXT CHECK(state IN ('open', 'closed', 'merged')) DEFAULT 'open',
    suggested_labels_json TEXT NOT NULL,
    suggested_reviewers_json TEXT NOT NULL,
    has_reproduction_steps INTEGER NOT NULL,
    triage_status TEXT CHECK(triage_status IN ('pending', 'triaged', 'ignored')) DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS triage_actions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    item_id TEXT NOT NULL REFERENCES triage_items(id) ON DELETE CASCADE,
    action_type TEXT NOT NULL,
    details TEXT,
    executed_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_triage_status ON triage_items(triage_status, created_at DESC);
"#;
