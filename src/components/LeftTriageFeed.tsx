import React, { useState } from 'react';
import { 
  CircleDot, 
  GitPullRequest, 
  AlertCircle, 
  Layers 
} from 'lucide-react';
import { TriageItem } from '../types/ipc';

interface LeftTriageFeedProps {
  items: TriageItem[];
  selectedItemId: string;
  onSelectItem: (item: TriageItem) => void;
}

export const LeftTriageFeed: React.FC<LeftTriageFeedProps> = ({
  items,
  selectedItemId,
  onSelectItem,
}) => {
  const [filterType, setFilterType] = useState<'all' | 'issue' | 'pull_request' | 'missing_repro'>('all');

  const filteredItems = items.filter((it) => {
    if (filterType === 'all') return true;
    if (filterType === 'missing_repro') return !it.has_reproduction_steps;
    return it.item_type === filterType;
  });

  return (
    <aside className="w-96 bg-[#0d1117] border-r border-[#30363d] flex flex-col h-[calc(100vh-4rem-2.5rem)] select-none">
      {/* Header & Filter */}
      <div className="p-3 border-b border-[#30363d] bg-[#010409] space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1.5 text-xs font-bold text-white uppercase font-mono tracking-wider">
            <Layers className="w-3.5 h-3.5 text-[#3fb950]" />
            <span>Triage Ingestion Feed</span>
          </div>
          <span className="text-[10px] bg-[#161b22] text-[#3fb950] border border-[#30363d] px-1.5 py-0.5 rounded font-mono font-bold">
            {filteredItems.length} Items
          </span>
        </div>

        {/* Filter Pills */}
        <div className="grid grid-cols-4 gap-1 bg-[#0d1117] p-1 rounded-lg border border-[#30363d] text-[10px] font-mono">
          {(['all', 'issue', 'pull_request', 'missing_repro'] as const).map((ft) => (
            <button
              key={ft}
              onClick={() => setFilterType(ft)}
              className={`py-1 text-center rounded capitalize transition font-bold ${
                filterType === ft
                  ? 'bg-[#238636] text-white'
                  : 'text-[#8b949e] hover:text-white'
              }`}
            >
              {ft === 'missing_repro' ? 'No Repro' : ft === 'pull_request' ? 'PRs' : ft === 'issue' ? 'Issues' : 'All'}
            </button>
          ))}
        </div>
      </div>

      {/* Items List */}
      <div className="flex-1 overflow-y-auto p-2.5 space-y-2 text-xs">
        {filteredItems.map((item) => {
          const isSelected = selectedItemId === item.id;
          const isPR = item.item_type === 'pull_request';

          return (
            <div
              key={item.id}
              onClick={() => onSelectItem(item)}
              className={`p-3 rounded-lg border cursor-pointer transition space-y-1.5 ${
                isSelected
                  ? 'bg-[#161b22] border-[#388bfd] shadow-lg'
                  : 'bg-[#010409] border-[#30363d] hover:border-[#8b949e]'
              }`}
            >
              {/* Type and Number */}
              <div className="flex items-center justify-between text-[10px] font-mono">
                <div className="flex items-center space-x-1.5 font-bold">
                  {isPR ? (
                    <GitPullRequest className="w-3.5 h-3.5 text-[#8957e5]" />
                  ) : (
                    <CircleDot className="w-3.5 h-3.5 text-[#3fb950]" />
                  )}
                  <span className="text-white">#{item.number}</span>
                </div>

                {!item.has_reproduction_steps && (
                  <span className="bg-[#d29922]/20 text-[#d29922] border border-[#d29922]/40 px-1 py-0.2 rounded flex items-center space-x-0.5">
                    <AlertCircle className="w-3 h-3" />
                    <span>No Repro</span>
                  </span>
                )}
              </div>

              {/* Title */}
              <div className="text-xs font-bold text-[#f0f6fc] line-clamp-2 leading-snug">
                {item.title}
              </div>

              {/* Author & Suggested Labels */}
              <div className="flex flex-wrap items-center gap-1 pt-1 border-t border-[#30363d]/60 text-[9px] font-mono">
                <span className="text-[#8b949e]">@{item.author_username}</span>
                {item.suggested_labels.slice(0, 2).map((lbl, idx) => (
                  <span
                    key={idx}
                    className="bg-[#161b22] text-[#8b949e] border border-[#30363d] px-1 rounded"
                  >
                    {lbl}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
};
