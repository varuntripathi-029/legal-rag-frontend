import React from 'react';

export default function Navbar({
  activeTab,
  setActiveTab,
  backendStatus,
  refreshStatus,
  openSettings,
  openChat,
  hasActiveSession
}) {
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
          
          {/* Subtle Live Connection Indicator */}
          <div className="flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#FAFAFA] border border-[#E5E5E5] text-xs" title="Connected to HuggingFace Production Space">
            <span 
              className={`w-2 h-2 rounded-full ${
                backendStatus.loading
                  ? 'bg-amber-400 animate-pulse'
                  : backendStatus.online
                  ? 'bg-[#111111]'
                  : 'bg-rose-500'
              }`}
            ></span>
            <span className="font-mono text-[#737373] hidden sm:inline text-[11px]">
              {backendStatus.online ? 'Groq Engine Ready' : 'Connecting...'}
            </span>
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
            title="Chamber Settings & Parameters"
          >
            <span className="material-symbols-outlined text-lg">tune</span>
          </button>
        </div>
      </div>
    </header>
  );
}
