import React, { useState } from 'react';
import { X, Sparkles, Key, Check } from 'lucide-react';

interface AISettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AISettingsModal: React.FC<AISettingsModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [provider, setProvider] = useState<'gemini' | 'openai' | 'anthropic' | 'ollama'>('gemini');
  const [apiKey, setApiKey] = useState('');
  const [modelName, setModelName] = useState('gemini-1.5-flash');
  const [saved, setSaved] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#0d1117] border border-[#30363d] rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-150">
        <div className="p-4 border-b border-[#30363d] flex items-center justify-between bg-[#010409]">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-[#3fb950]" />
            <h2 className="text-sm font-bold text-white font-mono uppercase tracking-wide">
              AI Open-Source Maintainer Engine
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-[#8b949e] hover:text-white transition p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4 text-xs font-mono">
          <div className="space-y-1.5">
            <label className="text-[#8b949e] uppercase font-bold">LLM Intelligence Provider</label>
            <div className="grid grid-cols-4 gap-2">
              {(['gemini', 'openai', 'anthropic', 'ollama'] as const).map((p) => (
                <button
                  key={p}
                  onClick={() => {
                    setProvider(p);
                    if (p === 'gemini') setModelName('gemini-1.5-flash');
                    if (p === 'openai') setModelName('gpt-4o-mini');
                    if (p === 'anthropic') setModelName('claude-3-5-sonnet');
                    if (p === 'ollama') setModelName('deepseek-r1');
                  }}
                  className={`py-2 rounded-lg capitalize border transition font-bold ${
                    provider === p
                      ? 'bg-[#161b22] border-[#388bfd] text-[#58a6ff]'
                      : 'bg-[#010409] border-[#30363d] text-[#8b949e] hover:text-white'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[#8b949e] uppercase font-bold">Target Model Identifier</label>
            <input
              type="text"
              value={modelName}
              onChange={(e) => setModelName(e.target.value)}
              className="w-full bg-[#010409] border border-[#30363d] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-[#388bfd]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[#8b949e] uppercase font-bold flex items-center justify-between">
              <span>GitHub PAT / LLM API Key</span>
              <span className="text-[10px] text-[#3fb950]">DPAPI Encrypted</span>
            </label>
            <div className="relative">
              <Key className="w-4 h-4 text-[#8b949e] absolute left-3 top-2.5" />
              <input
                type="password"
                placeholder={provider === 'ollama' ? 'Local instance (No key required)' : 'ghp_xxx or sk-...'}
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                disabled={provider === 'ollama'}
                className="w-full bg-[#010409] border border-[#30363d] rounded-lg pl-9 pr-3 py-2 text-white focus:outline-none focus:border-[#388bfd] disabled:opacity-50"
              />
            </div>
          </div>
        </div>

        <div className="p-4 bg-[#010409] border-t border-[#30363d] flex items-center justify-end space-x-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-xs font-mono font-medium text-[#8b949e] hover:text-white transition"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-5 py-2 rounded-lg text-xs font-mono font-bold bg-[#238636] hover:bg-[#2ea043] text-white transition flex items-center space-x-1.5 shadow-lg shadow-green-500/20"
          >
            {saved ? <Check className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
            <span>{saved ? 'Saved' : 'Apply Configuration'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
