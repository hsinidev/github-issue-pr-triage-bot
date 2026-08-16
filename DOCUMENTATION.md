# Comprehensive User Guide & Technical Manual: GitHub Issue & PR Triage Bot (`Octo Slate`)

Welcome to the comprehensive documentation manual for **Octo Slate** (Automated Open-Source & Enterprise GitHub Repository Triage, AST Codebase Impact Analysis, Automated Labeling, Duplicate Detection, and PR Review Copilot Workstation).

---

## 1. Executive Overview & Problem Solved

Engineering maintainers of high-traffic open-source repositories and enterprise codebases face hundreds of new GitHub issues and pull requests weekly. Manually reproducing bugs, checking for duplicate tickets, requesting missing system logs, and performing preliminary code reviews consumes hours of developer time.

**Octo Slate** automates GitHub repository triage with:
1. **Semantic Duplicate Issue Detector**: Computes vector similarity across thousands of open and closed issues in milliseconds.
2. **Automated Labeling & Team Routing Engine**: Analyzes issue bodies and labels them (*Bug, Feature, Security, Documentation*) while pinging the relevant CODEOWNERS team.
3. **AST Codebase Impact & Breaking Change Analyzer**: Reviews PR git diffs to detect breaking API changes, missing unit tests, and performance regressions.
4. **1-Click Review Comment & Bot Reply Dispatch**: Dispatches automated triage comments via GitHub GraphQL & REST APIs.

---

## 2. System Architecture & Triage Flow

```mermaid
graph TD
    A["GitHub Webhooks (Issues, Pull Requests, Comments)"] --> B["Octo Slate Ingestion Bridge"]
    B --> C["Vector Similarity Duplicate Detector (SQLite FTS5 + Embeddings)"]
    C --> D["AST Code Diff & Breaking Change Analyzer"]
    D --> E["Triage Decision Matrix (SQLite WAL)"]
    E --> F["React 19 Tri-Zone Maintainer Cockpit"]
    F --> G["1-Click GitHub API Comment & Label Dispatcher"]
```

---

## 3. Tri-Zone UI Command Center Breakdown

```
+------------------------------------------------------------------------------------------------+
|  OCTO SLATE v2.0  [🟢 Repos: 4 Active] [📥 Open Issues: 84] [🔀 PRs: 12] [⚡ Avg Triage: 800ms]  |
+----------------------+---------------------------------------+---------------------------------+
|  ZONE 1: TRIAGE QUEUE|  ZONE 2: ISSUE / PR CANVAS & AST DIFF |  ZONE 3: AI TRIAGE BOT ACTIONS  |
|                      |                                       |                                 |
|  📥 [Pending Triage] |  Issue #402: "Memory leak in Tokio loop| [AI Triage Findings: 92% Conf]  |
|  • #402 (Issue) [BUG]|  Author: @rustacean_99                |  • Category: Performance / Bug  |
|  • #401 (PR) [REVIEW]|                                       |  • Potential Duplicate:         |
|  • #398 (Issue) [DUP]|  Description:                         |    Matches Issue #312 (88% Sim) |
|                      |  "Under high concurrency (>10k req/s),|                                 |
|  🔀 [Pull Requests]  |   memory usage climbs linearly..."    |  [Suggested Bot Reply Draft]    |
|  • PR #401: Add Auth |                                       |  "Thanks @rustacean_99! This    |
|    Diff: +420 / -30  |  [ AST Impact: Async runtime loop ]   |   appears related to #312. Could|
|    Tests Added: YES  |  [ Stack Trace: tokio::sync::mpsc ]   |   you verify with v2.1-beta?"   |
|                      |                                       |                                 |
|  [⚡ Run Auto Triage]|  [ View Related Closed Issues ]       |  [✔️ Apply Labels & Post Reply] |
+----------------------+---------------------------------------+---------------------------------+
```

---

## 4. Database Schema & Data Models

```sql
CREATE TABLE IF NOT EXISTS github_repos (
    id TEXT PRIMARY KEY,
    owner TEXT NOT NULL,
    name TEXT NOT NULL,
    webhook_secret TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(owner, name)
);

CREATE TABLE IF NOT EXISTS triaged_items (
    id TEXT PRIMARY KEY,
    repo_id TEXT NOT NULL REFERENCES github_repos(id),
    number INTEGER NOT NULL,
    item_type TEXT NOT NULL, -- 'issue', 'pull_request'
    title TEXT NOT NULL,
    body TEXT,
    author TEXT NOT NULL,
    suggested_labels_json TEXT,
    duplicate_of_number INTEGER,
    status TEXT NOT NULL DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

---

## 5. Tauri Native IPC Command API

| Command | Request Payload | Return Type |
| :--- | :--- | :--- |
| `get_triage_queue` | `{ repo_id: String }` | `Vec<TriagedItem>` |
| `analyze_git_diff` | `{ pr_number: u32, diff_content: String }` | `PrAnalysisReport` |
| `post_github_triage_action`| `{ item_id: String, labels: Vec<String>, comment: String }` | `Result<(), String>` |
