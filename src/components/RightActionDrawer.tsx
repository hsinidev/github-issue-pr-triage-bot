import React, { useState } from 'react';
import { 
  Bot, 
  Download, 
  Send, 
  CheckCircle2, 
  ShieldCheck 
} from 'lucide-react';

export const RightActionDrawer: React.FC = () => {
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const handleCanned = (title: string) => {
    setExportNotice(`Applied template: ${title}`);
    setTimeout(() => setExportNotice(null), 3000);
  };

  const handleExport = (format: 'json' | 'md') => {
    const filename = `triage_audit_${Date.now()}.${format}`;
    setExportNotice(`Exported ${filename}`);
    setTimeout(() => setExportNotice(null), 3000);
  };

  return (
    <aside className="w-80 bg-[#0d1117] border-l border-[#30363d] flex flex-col h-[calc(100vh-4rem-2.5rem)] p-4 space-y-4 overflow-y-auto select-none font-mono">
      {/* Header */}
      <div className="flex items-center space-x-2 pb-3 border-b border-[#30363d]">
        <Bot className="w-4 h-4 text-[#3fb950]" />
        <h2 className="text-xs font-bold text-white uppercase tracking-wider">
          Maintainer Action Deck
        </h2>
      </div>

      {/* Canned Responses Stack */}
      <div className="space-y-3 flex-1 overflow-y-auto text-xs">
        <div className="text-[10px] text-[#8b949e] uppercase font-bold">
          Canned Maintainer Macros
        </div>

        {/* Template 1 */}
        <div className="bg-[#010409] p-3 rounded-lg border border-[#30363d] space-y-1.5">
          <div className="flex items-center justify-between text-[10px]">
            <span className="text-[#d29922] font-bold">Missing MRE Template</span>
            <span className="text-[#8b949e]">Bot Macro</span>
          </div>
          <p className="text-[11px] text-[#8b949e] leading-snug">
            Requests minimal reproducible example and OS environment specs.
          </p>
          <button
            onClick={() => handleCanned('Missing MRE')}
            className="w-full bg-[#161b22] hover:bg-[#30363d] text-white py-1 rounded text-[10px] font-bold border border-[#30363d] transition flex items-center justify-center space-x-1"
          >
            <Send className="w-3 h-3 text-[#d29922]" />
            <span>Post Canned Comment</span>
          </button>
        </div>

        {/* Template 2 */}
        <div className="bg-[#010409] p-3 rounded-lg border border-[#30363d] space-y-1.5">
          <div className="flex items-center justify-between text-[10px]">
            <span className="text-[#58a6ff] font-bold">CI Re-Run & Benchmark</span>
            <span className="text-[#8b949e]">Workflow</span>
          </div>
          <p className="text-[11px] text-[#8b949e] leading-snug">
            Dispatches GitHub Actions matrix benchmark across Windows and Linux.
          </p>
          <button
            onClick={() => handleCanned('CI Trigger')}
            className="w-full bg-[#161b22] hover:bg-[#30363d] text-white py-1 rounded text-[10px] font-bold border border-[#30363d] transition flex items-center justify-center space-x-1"
          >
            <Send className="w-3 h-3 text-[#58a6ff]" />
            <span>Trigger GitHub Action</span>
          </button>
        </div>
      </div>

      {/* Exporters */}
      <div className="space-y-2 pt-2 border-t border-[#30363d]">
        <label className="text-[10px] text-[#8b949e] uppercase font-bold flex items-center justify-between">
          <span>Release & Triage Exporters:</span>
          <ShieldCheck className="w-3.5 h-3.5 text-[#3fb950]" />
        </label>

        <button
          onClick={() => handleExport('json')}
          className="w-full bg-[#161b22] hover:bg-[#30363d] text-[#58a6ff] border border-[#30363d] py-1.5 rounded-lg text-xs transition flex items-center justify-center space-x-1.5"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Triage Audit Log JSON</span>
        </button>

        <button
          onClick={() => handleExport('md')}
          className="w-full bg-[#161b22] hover:bg-[#30363d] text-[#3fb950] border border-[#30363d] py-1.5 rounded-lg text-xs transition flex items-center justify-center space-x-1.5"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Changelog & Release Notes MD</span>
        </button>
      </div>

      {exportNotice && (
        <div className="text-[11px] text-[#3fb950] font-mono flex items-center space-x-1 pt-1">
          <CheckCircle2 className="w-3.5 h-3.5 text-[#3fb950]" />
          <span>{exportNotice}</span>
        </div>
      )}
    </aside>
  );
};
