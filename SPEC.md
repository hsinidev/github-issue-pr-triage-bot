# GitHub Issue & PR Automated Triage Bot (`26-github-issue-pr-triage-bot`)

**Application ID**: `26`  
**Domain**: Developer Tooling, Open-Source Maintenance, GitHub GraphQL & Automated PR Triage  
**Architecture**: Tauri v2 (Rust Backend + Native Windows WebView2) + React 19 (TypeScript + Tailwind CSS)

---

## 🎨 1. Unique Visual Identity & Design System

### Theme: "Octo Slate (Open-Source Maintenance Cockpit)"
Designed to feel like an elite open-source maintainer's command bridge, featuring GitHub dark mode `#0d1117` tones, crisp branch purple `#a371f7`, pull-request green `#238636`, and high-density triage matrix tables.

- **Primary Color Palette**:
  - `bg-base`: `#010409` (GitHub Deep Obsidian)
  - `surface-canvas`: `#0d1117` (Dark Repository Surface)
  - `surface-card`: `#161b22` (Elevated Issue / PR Card)
  - `accent-pr-open`: `#238636` (Open PR Emerald Green)
  - `accent-pr-merged`: `#8957e5` (Merged PR Royal Violet)
  - `accent-issue-open`: `#3fb950` (Active Issue Green)
  - `accent-amber`: `#d29922` (Needs Review / Missing Reproduction Steps)
  - `border-octo`: `#30363d` (Official 1px GitHub Border)
  - `text-primary`: `#f0f6fc` (Crisp Off-White)
  - `text-secondary`: `#8b949e` (Muted Developer Gray)

- **Typography & Font System**:
  - Primary UI Font: `-apple-system`, `BlinkMacSystemFont`, `Segoe UI`, sans-serif
  - Monospace Code Font: `JetBrains Mono` (for commit SHAs `7f8a19b`, issue numbers `#482`, and AST diff chunks)
  - Label Badges: Rounded pills with exact GitHub hex colors (`bug`, `enhancement`, `good first issue`)

- **Window Layout & Structure (Maintainer Triage Matrix)**:
  - **Zone 1 (Top Repository Selector & Maintenance Health - 72px fixed)**:
    - Active Repository Switcher: Dropdown with monitored repos (`● rust-lang/rust`, `● antigravity/tauri-monorepo`).
    - Maintenance Health Metrics: Open Issues (`142`), Pending PRs (`18`), Stale Issues Auto-Labeled (`34`), Average Time to First Review (`45 mins`).
  - **Zone 2 (Left Unified Triage Stream - 460px fixed)**:
    - Real-Time Feed: Unified list of incoming Issues and Pull Requests with AI Intent Badges (`Bug Report - Missing Stacktrace`, `Feature Request - High Demand`, `Spam / Promotion`).
  - **Zone 3 (Right AI Triage Sandbox & 1-Click Action Bar - Fluid Flex-1)**:
    - Detailed Issue / PR View with Markdown renderer and syntax-highlighted code diffs.
    - Automated Triage Recommendations:
      - Suggested Labels: `bug`, `backend-rust`, `windows-os`.
      - Suggested Reviewers: Based on git blame history (`@alexcodes`).
      - 1-Click Action Hub: `Apply Suggested Labels`, `Request Reproduction Steps with AI Comment`, `Trigger CI Re-Run`, `Close as Duplicate`.

---

## 💼 2. Business Problem & Solution Architecture

### Business Problem
Maintainers of popular open-source repositories and engineering leads spend 10–15 hours weekly reading vague bug reports, asking for missing reproduction steps, manually assigning labels, and finding suitable code reviewers. Important PRs sit unreviewed for weeks.

### Operational Solution
A native desktop maintenance client that listens to GitHub GraphQL webhooks and REST events, uses a local NLP/LLM engine to classify bug severity and check for missing stack traces, suggests exact labels and reviewers based on git blame history, and executes one-click automated responses.

```mermaid
graph TD
    A["GitHub Webhooks / GraphQL API"] --> B["Tauri Rust Ingestion Engine"]
    B --> C["Issue & PR Classifier (Local LLM / Ollama)"]
    C -->|"Check Reproduction Steps & Stack Trace"| D["Triage Heuristic Engine"]
    D --> E["Git Blame Reviewer Matcher (octocrab)"]
    E --> F["Local SQLite Triage DB"]
    F --> G["React 19 Octo Slate UI"]
    G -->|"Maintainer 1-Click Action"| H["GitHub GraphQL API (Mutations)"]
    H -->|"Apply Labels, Post Comment, Assign Reviewers"| I["GitHub Live Repository"]
```

---

## 🗄️ 3. Embedded Database Schema (`rusqlite`)

```sql
-- Local Embedded Database Schema: github_triage.db
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS monitored_repos (
    id TEXT PRIMARY KEY,                       -- e.g. "antigravity/monorepo"
    owner TEXT NOT NULL,
    repo_name TEXT NOT NULL,
    encrypted_github_token TEXT NOT NULL,      -- Fine-grained PAT encrypted via Windows DPAPI
    auto_label_enabled INTEGER DEFAULT 1,
    is_active INTEGER DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS triage_items (
    id TEXT PRIMARY KEY,                       -- Node ID e.g. "I_kwDOA123"
    repo_id TEXT NOT NULL REFERENCES monitored_repos(id) ON DELETE CASCADE,
    number INTEGER NOT NULL,
    item_type TEXT CHECK(item_type IN ('issue', 'pull_request')) NOT NULL,
    title TEXT NOT NULL,
    body_markdown TEXT NOT NULL,
    author_username TEXT NOT NULL,
    state TEXT CHECK(state IN ('open', 'closed', 'merged')) DEFAULT 'open',
    suggested_labels_json TEXT NOT NULL,       -- JSON array of label names
    suggested_reviewers_json TEXT NOT NULL,    -- JSON array of GitHub usernames
    has_reproduction_steps INTEGER NOT NULL,   -- 1 = yes, 0 = missing
    triage_status TEXT CHECK(triage_status IN ('pending', 'triaged', 'ignored')) DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS triage_actions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    item_id TEXT NOT NULL REFERENCES triage_items(id) ON DELETE CASCADE,
    action_type TEXT NOT NULL,                 -- "APPLIED_LABELS", "POSTED_COMMENT", "ASSIGNED_REVIEWER"
    details TEXT,
    executed_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_triage_status ON triage_items(triage_status, created_at DESC);
```

---

## 🔌 4. Tauri v2 IPC Command Interface

### Rust Backend Commands (`src-tauri/src/commands.rs`)
```rust
use serde::{Deserialize, Serialize};
use tauri::command;

#[derive(Debug, Serialize, Deserialize)]
pub struct TriageItemDTO {
    pub id: String,
    pub number: u32,
    pub item_type: String,
    pub title: String,
    pub author: String,
    pub suggested_labels: Vec<String>,
    pub suggested_reviewers: Vec<String>,
    pub has_repro: bool,
    pub triage_status: String,
}

#[command]
pub async fn sync_repo_triage_feed(repo_id: String) -> Result<Vec<TriageItemDTO>, String> {
    // Queries GitHub GraphQL API v4 and scores new issues with local LLM in Rust
    Ok(vec![])
}

#[command]
pub async fn apply_triage_actions(item_id: String, labels: Vec<String>, comment: Option<String>) -> Result<bool, String> {
    // Executes GraphQL mutations adding labels and posting automated response
    Ok(true)
}
```

### TypeScript Client Bridge (`src/types/ipc.ts`)
```typescript
export interface TriageItem {
  id: string;
  number: number;
  item_type: 'issue' | 'pull_request';
  title: string;
  author: string;
  suggested_labels: string[];
  suggested_reviewers: string[];
  has_repro: boolean;
  triage_status: 'pending' | 'triaged' | 'ignored';
}
```

---

## 🌐 5. External APIs, GitHub GraphQL & Webhook Bindings

| Integration | Protocol | Endpoint | Auth Mechanism |
| :--- | :--- | :--- | :--- |
| **GitHub GraphQL API v4** | HTTPS GraphQL | `POST https://api.github.com/graphql` | `Bearer {GITHUB_PAT}` |
| **GitHub REST API v3** | HTTPS REST | `GET https://api.github.com/repos/{owner}/{repo}/...` | `Bearer {GITHUB_PAT}` |
| **Octocrab Rust Crate** | Native Rust Client | Asynchronous, typed GitHub client library | Fine-Grained Personal Access Token |

---

## 📚 6. Documentation, GitHub References & Realistic Mock Data

### Official Documentation
- [GitHub GraphQL API Documentation](https://docs.github.com/en/graphql) - *Issue and PR mutation queries*
- [Octocrab Rust SDK](https://docs.rs/octocrab/latest/octocrab/) - *High-level GitHub API client*
- [GitHub Webhooks Guide](https://docs.github.com/en/webhooks) - *Repository event payloads*

### Reference GitHub Repositories
- [XAMPPRocky/octocrab](https://github.com/XAMPPRocky/octocrab) - *Official Rust GitHub client*
- [actions/toolkit](https://github.com/actions/toolkit) - *GitHub automation patterns*

### Realistic Issue Triage Mock Payload (`test_data/github_triage_item.json`)
```json
{
  "item_id": "I_kwDOA123901a",
  "number": 482,
  "type": "issue",
  "title": "Windows WebView2 crashes when loading WebGL canvas in v2.4",
  "author": "webgl_fanatic",
  "body": "Whenever I launch the application on Windows 11 with hardware acceleration enabled, the webview immediately panics with error code 0xc0000005.",
  "ai_triage_analysis": {
    "has_reproduction_steps": true,
    "has_stack_trace": true,
    "severity": "high",
    "suggested_labels": ["bug", "os: windows", "area: webview2"],
    "suggested_reviewers": ["alexcodes", "rust_maintainer"],
    "recommended_reply": "Thanks for reporting @webgl_fanatic! We have flagged this as a Windows WebView2 hardware acceleration issue and assigned our graphics maintainers."
  }
}
```

---

## 🚀 7. Core Features Checklist & Step-by-Step Milestones

- [ ] **Phase 1: GitHub GraphQL & REST Client in Rust**:
  - Ingest open issues, PRs, comments, and labels using `octocrab`.
  - Store tokens securely using Windows DPAPI encryption.
- [ ] **Phase 2: AI Bug Classification & Repro Detector**:
  - Parse issue markdown detecting presence of code blocks, environment specifications, and reproduction steps.
  - Suggest relevant repository labels with high confidence.
- [ ] **Phase 3: Octo Slate React 19 Frontend**:
  - Build high-density maintainer cockpit with GitHub Dark styling.
  - Implement 1-click action triggers for labeling, assigning, and commenting.
- [ ] **Phase 4: Git Blame Reviewer Recommendation Engine**:
  - Analyze modified files in PRs and recommend reviewers based on commit history.
- [ ] **Phase 5: Automated Stale Issue Management**:
  - Identify inactive issues and draft gentle reminder comments.
- [ ] **Phase 6: Native System Tray Maintenance Alerts**:
  - Alert maintainers when high-severity or security-related issues are filed.

---

- [ ] **Phase 7: Universal AI Assistant & Hybrid Model Selector (Gemini / ChatGPT / Local Ollama)**:
  - Add in-app API key configuration drawer with secure local encrypted storage for Google Gemini (`GEMINI_API_KEY`) and OpenAI ChatGPT (`OPENAI_API_KEY`).
  - Provide zero-token offline local Ollama integration (`http://localhost:11434` e.g. `llama3.2`, `deepseek-r1`, `mistral`) for privacy-sensitive users without API keys.
  - Implement interactive AI copilot assistant panel providing domain-specific intelligence and automated suggestions.
- [ ] **Phase 8: Dual-Distribution Packaging (`web-dist` & `desktop-dist`)**:
  - Compile optimized `web-dist/` production bundle ready for VPS domain hosting behind Nginx / Cloudflare.
  - Package standalone portable `desktop-dist/windows/*.exe` single-file executable for instant distribution to clients with zero installer friction.
  - Generate `desktop-dist/macos/*.dmg` universal binary bundle for macOS users.

---

## 🛡️ 8. Performance Budget & Validation Protocol
- **Triage Speed**: Ingest + classify issue + suggest labels in `< 450 ms`.
- **Memory Footprint**: `< 50 MB` RAM idling in system tray.
- **API Safety**: Full rate-limit quota tracking preventing GitHub API secondary limit blocks.

---

## 🧠 9. Universal AI Engine & Hybrid Model Fallback Matrix

This application incorporates an in-app Multi-Model AI Engine allowing users to choose their preferred provider or run completely offline without an API key:

### 1. Supported AI Providers & Models
- **Google Gemini**:
  - Models: `gemini-1.5-flash` (Default ultra-fast), `gemini-1.5-pro` (Deep reasoning).
  - Auth: In-app API key input box (`AI Settings > Gemini API Key`) stored securely via local platform encryption.
- **OpenAI ChatGPT**:
  - Models: `gpt-4o-mini` (Cost-effective fast reasoning), `gpt-4o` (Flagship multimodal).
  - Auth: In-app API key input box (`AI Settings > OpenAI API Key`).
- **Local Ollama (100% Offline & Private)**:
  - Models: `llama3.2`, `deepseek-r1`, `mistral`, `qwen2.5`.
  - Endpoint: Configurable local URL (Default: `http://localhost:11434`).
  - Ideal for: Enterprise air-gapped security, zero-token cost, and private local data processing.

### 2. In-App AI Assistant & Settings Drawer
- **Model Selector Dropdown**: Switch between Gemini, OpenAI, and Ollama with 1 click.
- **Connection Health Check**: Live latency ping button testing the active API key or Ollama socket.
- **Domain AI Copilot Drawer**: Interactive side panel providing real-time recommendations, syntax checks, and automated task execution.

---

## 📦 10. Dual-Distribution Build & Packaging Protocol

To support both cloud VPS deployments and zero-install desktop distribution, the build pipeline outputs two distinct distribution artifacts:

### 1. Web Distribution (`dist/web-dist/`)
- **Target**: Cloud VPS / Dedicated Server / Shared Hosting via Custom Domain.
- **Artifacts**: Minified SPA production bundle (`index.html`, optimized JS/CSS chunks, static assets) + pre-configured `nginx-vps.conf` reverse proxy template.
- **Build Command**: `pnpm run build:web-dist`
- **Deployment**: Upload `dist/web-dist/26-github-issue-pr-triage-bot/` to `/var/www/html/` or configure Nginx/Caddy with SSL.

### 2. Desktop Distribution (`dist/desktop-dist/`)
- **Target**: Standalone desktop executables for Windows and macOS users.
- **Artifacts**:
  - **Windows**: Single portable GUI executable (`26-github-issue-pr-triage-bot.exe`) with embedded SQLite, native WebView2 bindings, and zero installer prerequisites.
  - **macOS**: Universal `.dmg` and `.app` bundles compatible with Apple Silicon (M1/M2/M3/M4) and Intel processors.
- **Build Command**: `pnpm run build:desktop-dist`
- **Distribution**: Share the single `.exe` or `.dmg` file directly with end-users for immediate double-click execution.
