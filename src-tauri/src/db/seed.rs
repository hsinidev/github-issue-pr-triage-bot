use rusqlite::{params, Connection, Result};

pub fn seed_initial_triage(conn: &Connection) -> Result<()> {
    let count: i64 = conn.query_row("SELECT COUNT(*) FROM monitored_repos", [], |row| row.get(0))?;
    if count == 0 {
        conn.execute(
            "INSERT INTO monitored_repos (id, owner, repo_name, encrypted_github_token, auto_label_enabled, is_active) VALUES (?1, ?2, ?3, ?4, ?5, ?6)",
            params![
                "antigravity/tauri-monorepo",
                "antigravity",
                "tauri-monorepo",
                "encrypted_token_dpapi_hsini",
                1,
                1
            ],
        )?;

        conn.execute(
            "INSERT INTO triage_items (id, repo_id, number, item_type, title, body_markdown, author_username, state, suggested_labels_json, suggested_reviewers_json, has_reproduction_steps, triage_status) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12)",
            params![
                "I_kwDOA123",
                "antigravity/tauri-monorepo",
                482,
                "issue",
                "Panic on SQLite WAL journal lock when spawning multiple Tauri WebView instances",
                "### Description\nWhen opening more than 3 instances of the app on Windows 11, the background worker panics with `os error 32 (file used by another process)`.\n\n### Steps to Reproduce\n1. Launch app instance 1.\n2. Open second window.\n3. Observe stderr panic trace.",
                "dev_alex_88",
                "open",
                r#"["bug", "backend-rust", "windows", "priority:high"]"#,
                r#"["hsinidev", "tauri-core-team"]"#,
                1,
                "pending"
            ],
        )?;

        conn.execute(
            "INSERT INTO triage_items (id, repo_id, number, item_type, title, body_markdown, author_username, state, suggested_labels_json, suggested_reviewers_json, has_reproduction_steps, triage_status) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12)",
            params![
                "PR_kwDOA124",
                "antigravity/tauri-monorepo",
                483,
                "pull_request",
                "fix(core): add retry backoff with jitter on SQLite locked connection attempts",
                "Addresses issue #482 by wrapping SQLite WAL connections in a 5-attempt exponential backoff loop with randomized jitter up to 250ms.",
                "rust_contributor",
                "open",
                r#"["enhancement", "backend-rust", "ready-for-review"]"#,
                r#"["hsinidev"]"#,
                1,
                "pending"
            ],
        )?;

        conn.execute(
            "INSERT INTO triage_items (id, repo_id, number, item_type, title, body_markdown, author_username, state, suggested_labels_json, suggested_reviewers_json, has_reproduction_steps, triage_status) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12)",
            params![
                "I_kwDOA125",
                "antigravity/tauri-monorepo",
                484,
                "issue",
                "App does not work please help",
                "It crashes when I click the button. Please fix ASAP.",
                "anonymous_coder",
                "open",
                r#"["needs-reproduction-steps", "invalid"]"#,
                r#"[]"#,
                0,
                "pending"
            ],
        )?;
    }

    Ok(())
}
