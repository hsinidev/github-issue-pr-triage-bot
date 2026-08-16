use rusqlite::{Connection, Result};
use serde_json::Value;

pub fn get_triage_items(conn: &Connection) -> Result<Vec<Value>> {
    let mut stmt = conn.prepare(
        "SELECT ti.id, ti.repo_id, ti.number, ti.item_type, ti.title, ti.body_markdown, ti.author_username, ti.state, ti.suggested_labels_json, ti.suggested_reviewers_json, ti.has_reproduction_steps, ti.triage_status, ti.created_at FROM triage_items ti ORDER BY ti.created_at DESC"
    )?;

    let rows = stmt.query_map([], |row| {
        let id: String = row.get(0)?;
        let repo: String = row.get(1)?;
        let num: i64 = row.get(2)?;
        let it_type: String = row.get(3)?;
        let title: String = row.get(4)?;
        let body: String = row.get(5)?;
        let author: String = row.get(6)?;
        let state: String = row.get(7)?;
        let labels_str: String = row.get(8)?;
        let revs_str: String = row.get(9)?;
        let repro: i64 = row.get(10)?;
        let triage_st: String = row.get(11)?;
        let created_at: String = row.get(12)?;

        let labels: Vec<String> = serde_json::from_str(&labels_str).unwrap_or_default();
        let reviewers: Vec<String> = serde_json::from_str(&revs_str).unwrap_or_default();

        Ok(serde_json::json!({
            "id": id,
            "repo_name": repo,
            "number": num,
            "item_type": it_type,
            "title": title,
            "body_markdown": body,
            "author_username": author,
            "state": state,
            "suggested_labels": labels,
            "suggested_reviewers": reviewers,
            "has_reproduction_steps": repro == 1,
            "triage_status": triage_st,
            "created_at": created_at
        }))
    })?;

    let mut result = Vec::new();
    for r in rows {
        if let Ok(val) = r {
            result.push(val);
        }
    }
    Ok(result)
}
