import React, { useState } from 'react';
import { 
  CircleDot, 
  GitPullRequest, 
  Sparkles, 
  Tag, 
  MessageSquare, 
  UserCheck, 
  Check 
} from 'lucide-react';
import { TriageItem } from '../types/ipc';

interface CenterItemViewerProps {
  item: TriageItem;
  onApplyLabels: (itemId: string, labels: string[]) => void;
  onRequestRepro: (itemId: string) => void;
  onAssignReviewers: (itemId: string, reviewers: string[]) => void;
}

export const CenterItemViewer: React.FC<CenterItemViewerProps> = ({
  item,
  onApplyLabels,
  onRequestRepro,
  onAssignReviewers,
}) => {
  const [notice, setNotice] = useState<string | null>(null);

  const isPR = item.item_type === 'pull_request';

  const handleAction = (type: 'labels' | 'repro' | 'reviewers') => {
    if (type === 'labels') {
      onApplyLabels(item.id, item.suggested_labels);
      setNotice(`Applied ${item.suggested_labels.length} labels to #${item.number}`);
    } else if (type === 'repro') {
      onRequestRepro(item.id);
      setNotice(`Posted AI reproduction steps request comment on #${item.number}`);
    } else {
      onAssignReviewers(item.id, item.suggested_reviewers);
      setNotice(`Assigned reviewers to #${item.number}`);
    }
    setTimeout(() => setNotice(null), 3000);
  };

  return (
    <main className="flex-1 bg-[#010409] flex flex-col h-[calc(100vh-4rem-2.5rem)] overflow-hidden border-r border-[#30363d] select-none">
      {/* Top Toolbar */}
      <div className="p-3 border-b border-[#30363d] bg-[#0d1117] flex items-center justify-between font-mono text-xs">
        <div className="flex items-center space-x-2">
          {isPR ? (
            <GitPullRequest className="w-4 h-4 text-[#8957e5]" />
          ) : (
            <CircleDot className="w-4 h-4 text-[#3fb950]" />
          )}
          <span className="text-[#8b949e] font-bold">#{item.number}</span>
          <span className="text-white font-bold">{item.repo_name}</span>
          <span className="bg-[#238636]/20 text-[#3fb950] border border-[#238636]/40 px-1.5 py-0.5 rounded font-bold uppercase text-[10px]">
            {item.state}
          </span>
        </div>

        <div className="text-[11px] text-[#8b949e]">
          Created: {item.created_at}
        </div>
      </div>

      {/* Item Body & AI Analysis Content */}
      <div className="flex-1 p-6 overflow-y-auto space-y-4">
        {/* Title */}
        <h2 className="text-base font-bold text-[#f0f6fc] leading-snug">
          {item.title}
        </h2>

        {/* AI Triage Recommendation Card */}
        <div className="bg-[#161b22] p-4 rounded-xl border border-[#30363d] space-y-3 shadow-lg font-mono text-xs">
          <div className="flex items-center justify-between pb-2 border-b border-[#30363d]">
            <div className="flex items-center space-x-2 text-[#a371f7]">
              <Sparkles className="w-4 h-4" />
              <span className="font-bold uppercase text-[11px]">AI Maintainer Triage Decision</span>
            </div>
            <span className="text-[#3fb950] text-[10px] font-bold">96% High Confidence</span>
          </div>

          <div className="grid grid-cols-2 gap-3 text-[11px]">
            <div>
              <span className="text-[#8b949e]">Suggested Labels:</span>
              <div className="flex flex-wrap gap-1 mt-1">
                {item.suggested_labels.map((lbl, i) => (
                  <span
                    key={i}
                    className="bg-[#0d1117] text-[#58a6ff] border border-[#388bfd]/30 px-1.5 py-0.5 rounded font-bold"
                  >
                    {lbl}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[#8b949e]">Suggested Code Reviewers:</span>
              <div className="flex flex-wrap gap-1 mt-1">
                {item.suggested_reviewers.length > 0 ? (
                  item.suggested_reviewers.map((rev, i) => (
                    <span
                      key={i}
                      className="bg-[#0d1117] text-[#a371f7] border border-[#8957e5]/30 px-1.5 py-0.5 rounded font-bold"
                    >
                      @{rev}
                    </span>
                  ))
                ) : (
                  <span className="text-[#8b949e] italic">No git blame match found</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Issue Markdown Body Box */}
        <div className="bg-[#0d1117] p-5 rounded-xl border border-[#30363d] space-y-3 font-sans text-xs text-[#f0f6fc] leading-relaxed">
          <div className="flex items-center space-x-2 font-mono text-[11px] text-[#8b949e] pb-2 border-b border-[#30363d]">
            <span>Author: <strong className="text-white">@{item.author_username}</strong></span>
          </div>

          <div className="whitespace-pre-wrap font-mono text-xs bg-[#010409] p-4 rounded-lg border border-[#30363d]/50 text-[#c9d1d9]">
            {item.body_markdown}
          </div>
        </div>
      </div>

      {/* Maintainer 1-Click Action Bar */}
      <div className="p-3 bg-[#0d1117] border-t border-[#30363d] flex items-center justify-between select-none">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => handleAction('labels')}
            className="flex items-center space-x-1.5 px-3.5 py-2 rounded-lg font-mono font-bold text-xs bg-[#238636] hover:bg-[#2ea043] text-white shadow-sm transition"
          >
            <Tag className="w-3.5 h-3.5" />
            <span>Apply All Labels</span>
          </button>

          {!item.has_reproduction_steps && (
            <button
              onClick={() => handleAction('repro')}
              className="flex items-center space-x-1.5 px-3.5 py-2 rounded-lg font-mono font-bold text-xs bg-[#161b22] hover:bg-[#30363d] text-[#d29922] border border-[#d29922]/40 transition"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Request Repro Steps</span>
            </button>
          )}

          {item.suggested_reviewers.length > 0 && (
            <button
              onClick={() => handleAction('reviewers')}
              className="flex items-center space-x-1.5 px-3.5 py-2 rounded-lg font-mono font-medium text-xs bg-[#161b22] hover:bg-[#30363d] text-[#a371f7] border border-[#8957e5]/40 transition"
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Assign Reviewers</span>
            </button>
          )}
        </div>
      </div>

      {notice && (
        <div className="bg-[#3fb950] text-[#010409] font-mono font-bold text-center text-xs py-1 flex items-center justify-center space-x-1">
          <Check className="w-3.5 h-3.5" />
          <span>{notice}</span>
        </div>
      )}
    </main>
  );
};
