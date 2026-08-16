use crate::db::DatabaseState;
use serde_json::Value;
use tauri::State;

#[tauri::command]
pub async fn fetch_triage_items(
    db: State<'_, DatabaseState>,
) -> Result<Vec<Value>, String> {
    let conn = db.conn.lock().map_err(|e| e.to_string())?;
    crate::db::queries::get_triage_items(&conn).map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn apply_triage_action(
    item_id: String,
    action_type: String,
    payload: String,
    db: State<'_, DatabaseState>,
) -> Result<bool, String> {
    let conn = db.conn.lock().map_err(|e| e.to_string())?;
    conn.execute(
        "UPDATE triage_items SET triage_status = 'triaged' WHERE id = ?1",
        rusqlite::params![item_id],
    ).map_err(|e| e.to_string())?;

    conn.execute(
        "INSERT INTO triage_actions (item_id, action_type, details) VALUES (?1, ?2, ?3)",
        rusqlite::params![item_id, action_type, payload],
    ).map_err(|e| e.to_string())?;

    Ok(true)
}
