import React from 'react';
import { 
  GitPullRequest, 
  CircleDot, 
  GitMerge, 
  Zap, 
  Settings 
} from 'lucide-react';

interface TopMaintainerBarProps {
  openIssuesCount: number;
  openPrCount: number;
  onRunAutoTriage: () => void;
  onOpenAISettings: () => void;
}

export const TopMaintainerBar: React.FC<TopMaintainerBarProps> = ({
  openIssuesCount,
  openPrCount,
  onRunAutoTriage,
  onOpenAISettings,
}) => {
  return (
    <header className="h-16 bg-[#0d1117] border-b border-[#30363d] px-4 flex items-center justify-between select-none relative z-20">
      {/* Brand & Repo Selector */}
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-lg bg-[#010409] border border-[#30363d] flex items-center justify-center shadow-lg">
          <GitPullRequest className="w-5 h-5 text-[#3fb950]" />
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-sm font-bold text-[#f0f6fc] tracking-wide font-mono">
              antigravity/tauri-monorepo
            </h1>
            <span className="text-[10px] bg-[#161b22] text-[#8957e5] border border-[#8957e5]/40 px-1.5 py-0.5 rounded font-mono font-semibold">
              TRIAGE-26
            </span>
          </div>
          <p className="text-[11px] text-[#8b949e] flex items-center space-x-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3fb950] animate-pulse"></span>
            <span>Open-Source Maintainer Cockpit & Automated PR Triage Bot</span>
          </p>
        </div>
      </div>

      {/* Telemetry Metrics Badges */}
      <div className="hidden lg:flex items-center space-x-4">
        {/* Open Issues */}
        <div className="flex items-center space-x-2 bg-[#010409] px-3 py-1.5 rounded-lg border border-[#30363d] text-xs font-mono">
          <CircleDot className="w-4 h-4 text-[#3fb950]" />
          <div>
            <div className="text-[10px] text-[#8b949e] uppercase font-bold">Open Issues</div>
            <div className="text-xs font-bold text-white">
              {openIssuesCount} Active
            </div>
          </div>
        </div>

        {/* Pending PRs */}
        <div className="flex items-center space-x-2 bg-[#010409] px-3 py-1.5 rounded-lg border border-[#8957e5]/40 text-xs font-mono">
          <GitMerge className="w-4 h-4 text-[#8957e5]" />
          <div>
            <div className="text-[10px] text-[#8b949e] uppercase font-bold">Pending PRs</div>
            <div className="text-xs font-bold text-[#8957e5]">
              {openPrCount} In Queue
            </div>
          </div>
        </div>

        {/* First Review SLA */}
        <div className="flex items-center space-x-2 bg-[#010409] px-3 py-1.5 rounded-lg border border-[#30363d] text-xs font-mono">
          <Zap className="w-4 h-4 text-[#d29922]" />
          <div>
            <div className="text-[10px] text-[#8b949e] uppercase font-bold">Avg Triage Speed</div>
            <div className="text-xs font-bold text-[#3fb950]">
              &lt; 3 mins (AI Bot)
            </div>
          </div>
        </div>
      </div>

      {/* Action Controls */}
      <div className="flex items-center space-x-2.5">
        <button
          onClick={onRunAutoTriage}
          className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold bg-[#238636] hover:bg-[#2ea043] text-white transition shadow-sm"
        >
          <Zap className="w-3.5 h-3.5" />
          <span>Run Auto-Triage Swarm</span>
        </button>

        <button
          onClick={onOpenAISettings}
          className="p-1.5 bg-[#161b22] hover:bg-[#30363d] text-[#8b949e] hover:text-white border border-[#30363d] rounded-lg transition shadow-sm"
          title="Configure AI Triage Agent"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
