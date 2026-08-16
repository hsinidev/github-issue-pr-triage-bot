# Octo Slate — GitHub Issue & PR Automated Triage Bot

<div align="center">

![Application ID](https://img.shields.io/badge/App%20ID-26-purple?style=for-the-badge)
![Tauri v2](https://img.shields.io/badge/Tauri-v2.0-orange?style=for-the-badge&logo=tauri)
![Rust Engine](https://img.shields.io/badge/Rust-GraphQL%20Triage%20Bot-red?style=for-the-badge&logo=rust)
![React 19](https://img.shields.io/badge/React-19.0-blue?style=for-the-badge&logo=react)
![GitHub Tooling](https://img.shields.io/badge/GitHub-Automated%20PR%20Triage-green?style=for-the-badge&logo=github)
![Status](https://img.shields.io/badge/Status-Production%20Ready-green?style=for-the-badge)

**Open-Source Maintainer Command Bridge, Automated GitHub Issue & PR Classifier, Reproduction Steps Verifier, and Git-Blame Reviewer Matcher.**

[Live Documentation](https://hsini.dev) • [Architecture Spec](./SPEC.md) • [Report Issue](https://github.com/hsinidev/50-exe-projects/issues)

</div>

---

## ⚡ Overview

**Octo Slate (`26-github-issue-pr-triage-bot`)** is an enterprise open-source maintainer workstation and automated triage bot built for Core Maintainers, Engineering Leads, and DevOps Teams. Powered by **Tauri v2**, an embedded **Rust GitHub Ingestion Engine**, **SQLite WAL triage ledger**, and a **React 19 Octo Slate Cockpit**, it parses incoming issues and pull requests, detects missing reproduction steps, suggests semantic GitHub labels, and assigns optimal reviewers via git blame history in seconds.

---

## 🎨 Visual Identity: "Octo Slate (Open-Source Maintenance Cockpit)"

- **GitHub Deep Obsidian (`#010409`)**: Developer-native terminal backdrop.
- **Dark Surface (`#0d1117` / `#161b22`)**: Elevated issue cards and code diff containers.
- **Open PR Green (`#238636`)**: Action buttons and active issue indicators.
- **Merged PR Royal Violet (`#8957e5`)**: PR badges and branch references.
- **Needs Review Amber (`#d29922`)**: Missing reproduction steps and triage warnings.
- **Crisp Off-White (`#f0f6fc`)**: High-contrast typography.

---


---

## 📸 Application Showcase

![Octo Slate — GitHub Issue & PR Automated Triage Bot](./26.png)

---

## 🌟 Key Capabilities & Highlights

- ⚡ **Automated Issue & PR Classifier**: Automatically analyzes bug reports for stack traces, reproduction steps, and system environment info.
- 🏷️ **1-Click Semantic Labeling**: Suggests and applies exact repository labels (`bug`, `backend-rust`, `windows`, `priority:high`).
- 👤 **Git-Blame Code Reviewer Mapping**: Recommends appropriate core team reviewers based on touched files and commit history.
- 💬 **Canned Maintainer Macros**: 1-click dispatch of minimal reproduction example requests, duplicate flags, and benchmark CI triggers.
- 📊 **Maintainer Telemetry Ribbon**: Live tracking of Open Issues, Pending PRs, and Average Triage Response Time.
- 📈 **2-Format Exporters**: Export Triage Audit Log (`.json`) and Release Notes Changelog Draft (`.md`).
- 📦 **100% Offline Standalone Windows Executable**: Zero required external daemon with embedded SQLite storage and DPAPI encrypted credentials.

---

## 🏗️ Architecture & Pipeline

```mermaid
graph TD
    A["GitHub Webhooks / GraphQL API"] --> B["Tauri Rust Ingestion Engine"]
    B --> C["Issue & PR Classifier (Local LLM / Ollama)"]
    C -->|"Check Reproduction Steps & Stack Trace"| D["Triage Heuristic Engine"]
    D --> E["Git Blame Reviewer Matcher"]
    E --> F["Local SQLite Triage DB"]
    F --> G["React 19 Octo Slate UI"]
    G -->|"Maintainer 1-Click Action"| H["GitHub GraphQL API Mutations"]
    H -->|"Apply Labels, Post Comment, Assign Reviewers"| I["GitHub Live Repository"]
```

---

## 🗄️ Database Schema & Storage Protocol

| Table Name | Description | Key Indexes |
| :--- | :--- | :--- |
| `monitored_repos` | Repositories, owners, auto-label rules, and encrypted tokens | Primary Key |
| `triage_items` | Issues and PRs, suggested labels, reviewers, and repro step flags | `idx_triage_status` |
| `triage_actions` | Maintainer actions audit log (labels applied, comments posted) | Cascading `item_id` |

---

## 📦 Dual-Distribution Directory Structure

```
apps/26-github-issue-pr-triage-bot/dist/
├── desktop/
│   └── 26-github-issue-pr-triage-bot.exe     # Standalone Offline Windows Binary
└── web/
    ├── index.html                           # Production SPA entrypoint
    ├── profile.png                          # Developer Avatar Asset
    └── assets/                              # Optimized JS/CSS bundles
```

---

## 🛠️ Getting Started

### 1. Run in Development Mode
```bash
# Start frontend dev server
pnpm dev

# Run native desktop app via Tauri
pnpm tauri dev
```

### 2. Build Standalone Offline Executable
```bash
pnpm tauri build --no-bundle
```

---

## 👨‍💻 Author & Lead Architect

**HSINI MOHAMED**  
*Lead Systems Architect & Full-Stack Developer*

- 🌐 **Master Portfolio**: [https://hsini.dev](https://hsini.dev)
- 🐙 **GitHub**: [@hsinidev](https://github.com/hsinidev)
- 💼 **LinkedIn**: [in/hsinidev](https://linkedin.com/in/hsinidev/)
- 🐦 **Twitter / X**: [@hsini_dev](https://twitter.com/hsini_dev)
- 📬 **Direct Contact**: [contact@hsini.dev](mailto:contact@hsini.dev)

---

## 📄 License
This project is licensed under the **MIT License**.
