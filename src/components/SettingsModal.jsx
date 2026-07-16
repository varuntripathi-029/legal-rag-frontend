import React from 'react';

export default function SettingsModal({ isOpen, onClose, apiUrl }) {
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
              <p className="text-[11px] text-[#737373] font-mono">Inference Parameters & Production Stack</p>
            </div>
          </div>
          <button onClick={onClose} className="text-[#737373] hover:text-[#1A1A1A] p-1 rounded-md hover:bg-white">
            <span className="material-symbols-outlined text-base">close</span>
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-5">
          
          {/* Production Endpoint Info */}
          <div className="p-3.5 rounded-lg bg-[#FAFAFA] border border-[#E5E5E5]">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-semibold text-[#1A1A1A]">Active Cloud Backend (Vercel / HuggingFace)</span>
              <span className="px-2 py-0.5 rounded-full bg-[#111111] text-[#FFFFFF] text-[10px] font-mono">Production</span>
            </div>
            <p className="font-mono text-[11px] text-[#737373] break-all">
              {apiUrl}
            </p>
          </div>

          {/* Model Info */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-[#FAFAFA] border border-[#E5E5E5]">
              <span className="text-[10px] font-mono uppercase text-[#737373] block mb-0.5">Embedding Model</span>
              <span className="text-xs font-bold text-[#1A1A1A] font-mono">bge-base-en-v1.5</span>
            </div>
            <div className="p-3 rounded-lg bg-[#FAFAFA] border border-[#E5E5E5]">
              <span className="text-[10px] font-mono uppercase text-[#737373] block mb-0.5">Inference Engine</span>
              <span className="text-xs font-bold text-[#1A1A1A] font-mono">Groq Llama-3.3-70B</span>
            </div>
          </div>

          {/* Statutory Grounding Note */}
          <div className="p-3.5 rounded-lg bg-[#FAFAFA] border border-[#E5E5E5] text-xs text-[#737373] leading-relaxed">
            <strong className="text-[#1A1A1A] block mb-0.5">Statutory Grounding Protocol:</strong>
            All contract analysis automatically performs semantic retrieval across the Indian Contract Act (1872), Constitutional provisions (Part III - Fundamental Rights), and landmark Indian appellate court precedents.
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-[#FAFAFA] border-t border-[#E5E5E5] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-[#111111] text-[#FFFFFF] font-medium text-xs hover:bg-[#262626] transition-all"
          >
            Close & Return
          </button>
        </div>
      </div>
    </div>
  );
}
