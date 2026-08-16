import { TriageItem } from '../types/ipc';

export const isTauriEnvironment = (): boolean => {
  return typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window;
};

export const INITIAL_ITEMS: TriageItem[] = [
  {
    id: 'I_kwDOA123',
    repo_name: 'antigravity/tauri-monorepo',
    number: 482,
    item_type: 'issue',
    title: 'Panic on SQLite WAL journal lock when spawning multiple Tauri WebView instances',
    body_markdown: '### Description\nWhen opening more than 3 instances of the app on Windows 11, the background worker panics with `os error 32 (file used by another process)`.\n\n### Steps to Reproduce\n1. Launch app instance 1.\n2. Open second window.\n3. Observe stderr panic trace.',
    author_username: 'dev_alex_88',
    state: 'open',
    suggested_labels: ['bug', 'backend-rust', 'windows', 'priority:high'],
    suggested_reviewers: ['hsinidev', 'tauri-core-team'],
    has_reproduction_steps: true,
    triage_status: 'pending',
    created_at: '2026-08-16 01:12:00',
  },
  {
    id: 'PR_kwDOA124',
    repo_name: 'antigravity/tauri-monorepo',
    number: 483,
    item_type: 'pull_request',
    title: 'fix(core): add retry backoff with jitter on SQLite locked connection attempts',
    body_markdown: 'Addresses issue #482 by wrapping SQLite WAL connections in a 5-attempt exponential backoff loop with randomized jitter up to 250ms.',
    author_username: 'rust_contributor',
    state: 'open',
    suggested_labels: ['enhancement', 'backend-rust', 'ready-for-review'],
    suggested_reviewers: ['hsinidev'],
    has_reproduction_steps: true,
    triage_status: 'pending',
    created_at: '2026-08-16 01:30:15',
  },
  {
    id: 'I_kwDOA125',
    repo_name: 'antigravity/tauri-monorepo',
    number: 484,
    item_type: 'issue',
    title: 'App does not work please help',
    body_markdown: 'It crashes when I click the button. Please fix ASAP.',
    author_username: 'anonymous_coder',
    state: 'open',
    suggested_labels: ['needs-reproduction-steps', 'invalid'],
    suggested_reviewers: [],
    has_reproduction_steps: false,
    triage_status: 'pending',
    created_at: '2026-08-16 01:45:00',
  }
];

export async function fetchTriageItems(): Promise<TriageItem[]> {
  if (isTauriEnvironment()) {
    try {
      const core = await import('@tauri-apps/api/core');
      return await core.invoke<TriageItem[]>('fetch_triage_items');
    } catch (e) {
      console.warn('Tauri IPC fetch_triage_items fallback:', e);
    }
  }
  return INITIAL_ITEMS;
}

export async function applyTriageAction(itemId: string, actionType: string, payload: string): Promise<boolean> {
  if (isTauriEnvironment()) {
    try {
      const core = await import('@tauri-apps/api/core');
      return await core.invoke<boolean>('apply_triage_action', { itemId, actionType, payload });
    } catch (e) {
      console.warn('Tauri IPC apply_triage_action fallback:', e);
    }
  }
  return true;
}
