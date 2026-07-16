import React, { useState } from 'react';

export default function Navbar({
  activeTab,
  setActiveTab,
  apiUrl,
  setApiUrl,
  backendStatus,
  refreshStatus,
  openSettings,
  openChat,
  hasActiveSession
}) {
  const [showApiDropdown, setShowApiDropdown] = useState(false);

  const presetUrls = [
    { label: 'Localhost Engine (FastAPI)', url: 'http://localhost:8000' },
    { label: 'HuggingFace Space (Cloud API)', url: 'https://babemario-legal-clause-be.hf.space' }
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-[#FFFFFF]/90 backdrop-blur-md border-b border-[#E5E5E5] transition-all duration-200">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Header */}
        <div 
          onClick={() => setActiveTab('landing')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-8 h-8 rounded-md bg-[#111111] flex items-center justify-center shadow-xs group-hover:bg-[#262626] transition-colors">
            <span className="material-symbols-outlined text-[#FFFFFF] text-lg">gavel</span>
          </div>
          <div>
            <h1 className="font-serif text-base md:text-lg font-bold tracking-tight text-[#1A1A1A] flex items-center gap-2">
              Your Lordship <span className="text-[#1A1A1A] text-xs font-sans font-medium px-2 py-0.5 rounded bg-[#FAFAFA] border border-[#E5E5E5]">Chamber</span>
            </h1>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-[#FAFAFA] p-1 rounded-lg border border-[#E5E5E5]">
          <button
            onClick={() => setActiveTab('landing')}
            className={`px-4 py-1.5 rounded-md text-xs font-medium transition-all duration-150 flex items-center gap-1.5 ${
              activeTab === 'landing'
                ? 'bg-[#111111] text-[#FFFFFF] shadow-xs'
                : 'text-[#737373] hover:text-[#1A1A1A] hover:bg-white'
            }`}
          >
            Chamber Portal
          </button>

          <button
            onClick={() => setActiveTab('chamber')}
            className={`px-4 py-1.5 rounded-md text-xs font-medium transition-all duration-150 flex items-center gap-1.5 ${
              activeTab === 'chamber'
                ? 'bg-[#111111] text-[#FFFFFF] shadow-xs'
                : 'text-[#737373] hover:text-[#1A1A1A] hover:bg-white'
            }`}
          >
            Analysis Suite
            {hasActiveSession && (
              <span className="w-1.5 h-1.5 rounded-full bg-[#111111] animate-pulse"></span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('knowledge')}
            className={`px-4 py-1.5 rounded-md text-xs font-medium transition-all duration-150 flex items-center gap-1.5 ${
              activeTab === 'knowledge'
                ? 'bg-[#111111] text-[#FFFFFF] shadow-xs'
                : 'text-[#737373] hover:text-[#1A1A1A] hover:bg-white'
            }`}
          >
            Indian Legal KB
          </button>
        </nav>

        {/* Right Action Bar & Status */}
        <div className="flex items-center gap-2.5">
          
          {/* Backend Status Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowApiDropdown(!showApiDropdown)}
              className="flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#FAFAFA] hover:bg-[#E5E5E5]/50 border border-[#E5E5E5] text-xs transition-colors"
              title="Click to change Backend API URL"
            >
              <span 
                className={`w-2 h-2 rounded-full ${
                  backendStatus.loading
                    ? 'bg-amber-400 animate-pulse'
                    : backendStatus.online
                    ? 'bg-[#111111]'
                    : 'bg-rose-500'
                }`}
              ></span>
              <span className="font-mono text-[#737373] hidden sm:inline text-[11px] truncate max-w-[140px]">
                {apiUrl.replace('http://', '').replace('https://', '')}
              </span>
              <span className="material-symbols-outlined text-xs text-[#737373]">expand_more</span>
            </button>

            {/* Dropdown Menu */}
            {showApiDropdown && (
              <div className="absolute right-0 mt-2 w-80 rounded-xl bg-[#FFFFFF] border border-[#E5E5E5] shadow-xl p-4 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#737373]">
                    Backend API Connection
                  </span>
                  <button 
                    onClick={refreshStatus}
                    className="text-[11px] text-[#111111] hover:underline flex items-center gap-1 font-medium"
                  >
                    <span className="material-symbols-outlined text-xs">refresh</span> Ping
                  </button>
                </div>

                <div className="space-y-1.5 mb-3">
                  {presetUrls.map((preset) => (
                    <button
                      key={preset.url}
                      onClick={() => {
                        setApiUrl(preset.url);
                        setShowApiDropdown(false);
                      }}
                      className={`w-full text-left p-2.5 rounded-lg text-xs transition-all flex items-center justify-between ${
                        apiUrl === preset.url
                          ? 'bg-[#111111] text-[#FFFFFF] font-medium'
                          : 'bg-[#FAFAFA] hover:bg-[#E5E5E5]/60 text-[#1A1A1A] border border-[#E5E5E5]'
                      }`}
                    >
                      <div>
                        <div className="text-xs">{preset.label}</div>
                        <div className={`font-mono text-[10px] truncate ${apiUrl === preset.url ? 'text-[#E5E5E5]' : 'text-[#737373]'}`}>
                          {preset.url}
                        </div>
                      </div>
                      {apiUrl === preset.url && (
                        <span className="material-symbols-outlined text-xs">check</span>
                      )}
                    </button>
                  ))}
                </div>

                <div className="border-t border-[#E5E5E5] pt-3">
                  <label className="text-[11px] text-[#737373] block mb-1">Custom API Endpoint URL:</label>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      value={apiUrl}
                      onChange={(e) => setApiUrl(e.target.value)}
                      placeholder="http://localhost:8000"
                      className="bg-[#FAFAFA] border border-[#E5E5E5] rounded px-2.5 py-1.5 text-xs text-[#1A1A1A] w-full focus:outline-none focus:border-[#111111]"
                    />
                    <button
                      onClick={() => setShowApiDropdown(false)}
                      className="px-3 py-1.5 bg-[#111111] text-[#FFFFFF] rounded font-medium text-xs hover:bg-[#262626]"
                    >
                      Set
                    </button>
                  </div>
                </div>

                {/* Status breakdown */}
                {backendStatus.online && backendStatus.details && (
                  <div className="mt-3 p-2.5 rounded bg-[#FAFAFA] border border-[#E5E5E5] text-[11px] space-y-1 text-[#737373]">
                    <div className="flex justify-between">
                      <span>Embedding:</span>
                      <span className="text-[#1A1A1A] font-mono truncate max-w-[130px]">
                        {backendStatus.details.embedding_model}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>LLM Engine:</span>
                      <span className="text-[#1A1A1A] font-mono truncate max-w-[130px]">
                        {backendStatus.details.llm_model}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>KB Documents:</span>
                      <span className="text-[#1A1A1A] font-mono">{backendStatus.details.kb_documents_loaded} indexed</span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Cross Examination AI Consultation Button */}
          {hasActiveSession && (
            <button
              onClick={openChat}
              className="px-3 py-1.5 rounded-md bg-[#111111] text-[#FFFFFF] font-medium text-xs hover:bg-[#262626] transition-all flex items-center gap-1.5 shadow-xs"
            >
              <span className="material-symbols-outlined text-sm">gavel</span>
              <span className="hidden sm:inline">Cross-Examine</span>
            </button>
          )}

          {/* Settings */}
          <button
            onClick={openSettings}
            className="p-1.5 rounded-md bg-[#FAFAFA] hover:bg-[#E5E5E5]/60 text-[#737373] hover:text-[#1A1A1A] transition-colors border border-[#E5E5E5]"
            title="Chamber Settings"
          >
            <span className="material-symbols-outlined text-lg">tune</span>
          </button>
        </div>
      </div>
    </header>
  );
}
