import React from 'react';

export default function SettingsModal({ isOpen, onClose, apiUrl, setApiUrl }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 animate-in fade-in duration-150">
      <div className="w-full max-w-lg bg-[#FFFFFF] border border-[#E5E5E5] rounded-xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="px-5 py-4 bg-[#FAFAFA] border-b border-[#E5E5E5] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-md bg-[#111111] text-[#FFFFFF] flex items-center justify-center">
              <span className="material-symbols-outlined text-base">tune</span>
            </div>
            <div>
              <h3 className="font-serif text-sm font-bold text-[#1A1A1A]">Chamber Settings</h3>
              <p className="text-[11px] text-[#737373] font-mono">Configure API Endpoints & Parameters</p>
            </div>
          </div>
          <button onClick={onClose} className="text-[#737373] hover:text-[#1A1A1A] p-1 rounded-md hover:bg-white">
            <span className="material-symbols-outlined text-base">close</span>
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-5">
          
          {/* API URL Selection */}
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#1A1A1A] mb-1.5 font-semibold">
              Active Backend Endpoint
            </label>
            <p className="text-xs text-[#737373] mb-3">
              Switch between local engine and cloud deployment:
            </p>

            <div className="space-y-2">
              <div 
                onClick={() => setApiUrl('http://localhost:8000')}
                className={`p-3 rounded-lg border cursor-pointer transition-all flex items-center justify-between ${
                  apiUrl === 'http://localhost:8000'
                    ? 'bg-[#111111] border-[#111111] text-[#FFFFFF] font-medium'
                    : 'bg-[#FAFAFA] border-[#E5E5E5] text-[#1A1A1A] hover:border-[#737373]'
                }`}
              >
                <div>
                  <div className="text-xs">Localhost Development Engine</div>
                  <div className={`text-[11px] font-mono ${apiUrl === 'http://localhost:8000' ? 'text-[#E5E5E5]' : 'text-[#737373]'}`}>
                    http://localhost:8000
                  </div>
                </div>
                {apiUrl === 'http://localhost:8000' && (
                  <span className="material-symbols-outlined text-sm">check</span>
                )}
              </div>

              <div 
                onClick={() => setApiUrl('https://babemario-legal-clause-be.hf.space')}
                className={`p-3 rounded-lg border cursor-pointer transition-all flex items-center justify-between ${
                  apiUrl === 'https://babemario-legal-clause-be.hf.space'
                    ? 'bg-[#111111] border-[#111111] text-[#FFFFFF] font-medium'
                    : 'bg-[#FAFAFA] border-[#E5E5E5] text-[#1A1A1A] hover:border-[#737373]'
                }`}
              >
                <div>
                  <div className="text-xs">HuggingFace Cloud Production Space</div>
                  <div className={`text-[11px] font-mono ${apiUrl === 'https://babemario-legal-clause-be.hf.space' ? 'text-[#E5E5E5]' : 'text-[#737373]'}`}>
                    https://babemario-legal-clause-be.hf.space
                  </div>
                </div>
                {apiUrl === 'https://babemario-legal-clause-be.hf.space' && (
                  <span className="material-symbols-outlined text-sm">check</span>
                )}
              </div>
            </div>

            <div className="mt-3">
              <label className="text-[11px] text-[#737373] block mb-1 font-mono">Custom Target URL:</label>
              <input
                type="text"
                value={apiUrl}
                onChange={(e) => setApiUrl(e.target.value)}
                placeholder="https://..."
                className="w-full bg-[#FAFAFA] border border-[#E5E5E5] rounded-lg px-3 py-1.5 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#111111] font-mono"
              />
            </div>
          </div>

          {/* Model Info */}
          <div className="pt-3 border-t border-[#E5E5E5] grid grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-[#FAFAFA] border border-[#E5E5E5]">
              <span className="text-[10px] font-mono uppercase text-[#737373] block mb-0.5">Embedding Model</span>
              <span className="text-xs font-bold text-[#1A1A1A] font-mono">bge-base-en-v1.5</span>
            </div>
            <div className="p-3 rounded-lg bg-[#FAFAFA] border border-[#E5E5E5]">
              <span className="text-[10px] font-mono uppercase text-[#737373] block mb-0.5">Inference Engine</span>
              <span className="text-xs font-bold text-[#1A1A1A] font-mono">Groq Llama-3.3-70B</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-[#FAFAFA] border-t border-[#E5E5E5] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-[#111111] text-[#FFFFFF] font-medium text-xs hover:bg-[#262626] transition-all"
          >
            Save & Return
          </button>
        </div>
      </div>
    </div>
  );
}
