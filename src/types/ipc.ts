export interface TriageItem {
  id: string;
  repo_name: string;
  number: number;
  item_type: 'issue' | 'pull_request';
  title: string;
  body_markdown: string;
  author_username: string;
  state: 'open' | 'closed' | 'merged';
  suggested_labels: string[];
  suggested_reviewers: string[];
  has_reproduction_steps: boolean;
  triage_status: 'pending' | 'triaged' | 'ignored';
  created_at: string;
}
