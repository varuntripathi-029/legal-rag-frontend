import React from 'react';

export default function LandingPage({ onStartAnalysis, onViewKB }) {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#1A1A1A] py-12 px-4 md:px-8">
      
      {/* Centered Hero Section */}
      <section className="max-w-[850px] mx-auto text-center flex flex-col items-center pt-8 pb-16">
        
        {/* Minimal Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FFFFFF] border border-[#E5E5E5] rounded-full mb-6 shadow-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-[#111111]"></span>
          <span className="font-mono text-[11px] text-[#737373] tracking-wide uppercase font-medium">
            Groq Llama-3.3-70B • BAAI/BGE-Base • High-Contrast RAG
          </span>
        </div>

        {/* Scaled & Refined Headline */}
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#1A1A1A] max-w-3xl leading-[1.15] mb-5">
          Your Lordship, Explain This.
        </h1>

        {/* Refined Subtitle */}
        <p className="text-sm sm:text-base text-[#737373] max-w-xl mx-auto mb-8 leading-relaxed font-normal">
          Because nobody reads a 47-page employment contract voluntarily. Instantly parse, OCR-verify, and cross-examine complex legal agreements for statutory and constitutional risks.
        </p>

        {/* Primary Action Triggers */}
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto justify-center">
          <button
            onClick={onStartAnalysis}
            className="px-6 py-2.5 bg-[#111111] text-[#FFFFFF] font-medium text-xs sm:text-sm rounded-lg hover:bg-[#262626] transition-all flex items-center justify-center gap-2 shadow-xs"
          >
            Enter The Chamber
            <span className="material-symbols-outlined text-base">arrow_forward</span>
          </button>

          <button
            onClick={onViewKB}
            className="px-6 py-2.5 bg-[#FFFFFF] border border-[#E5E5E5] text-[#1A1A1A] font-medium text-xs sm:text-sm rounded-lg hover:bg-[#FAFAFA] transition-all flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-base text-[#737373]">library_books</span>
            Inspect Legal KB
          </button>
        </div>

        {/* Quick Features Grid */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 w-full pt-8 border-t border-[#E5E5E5] text-left">
          <div className="p-4 bg-[#FFFFFF] border border-[#E5E5E5] rounded-lg">
            <span className="material-symbols-outlined text-[#111111] text-xl mb-2 block">document_scanner</span>
            <h4 className="text-xs font-semibold text-[#1A1A1A]">Multi-Format OCR</h4>
            <p className="text-[11px] text-[#737373] mt-0.5">Scanned PDFs, JPG/PNG & TXT parsed seamlessly</p>
          </div>
          <div className="p-4 bg-[#FFFFFF] border border-[#E5E5E5] rounded-lg">
            <span className="material-symbols-outlined text-[#111111] text-xl mb-2 block">balance</span>
            <h4 className="text-xs font-semibold text-[#1A1A1A]">Statutory Grounding</h4>
            <p className="text-[11px] text-[#737373] mt-0.5">Indian Contract Act 1872 & Constitution grounded</p>
          </div>
          <div className="p-4 bg-[#FFFFFF] border border-[#E5E5E5] rounded-lg">
            <span className="material-symbols-outlined text-[#111111] text-xl mb-2 block">bolt</span>
            <h4 className="text-xs font-semibold text-[#1A1A1A]">Real-Time Streaming</h4>
            <p className="text-[11px] text-[#737373] mt-0.5">High-speed clause-by-clause SSE token evaluation</p>
          </div>
          <div className="p-4 bg-[#FFFFFF] border border-[#E5E5E5] rounded-lg">
            <span className="material-symbols-outlined text-[#111111] text-xl mb-2 block">gavel</span>
            <h4 className="text-xs font-semibold text-[#1A1A1A]">Cross-Examination</h4>
            <p className="text-[11px] text-[#737373] mt-0.5">Interactive Q&A backed by exact citations</p>
          </div>
        </div>
      </section>

      {/* Centered Problem Block */}
      <section className="max-w-[850px] mx-auto py-12 border-t border-[#E5E5E5]">
        <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-xl p-8 shadow-xs">
          <div className="font-mono text-[11px] text-[#737373] uppercase tracking-wider mb-2">The Obfuscation Problem</div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1A1A1A] mb-4 border-l-3 border-[#111111] pl-4">
            Let's be honest...
          </h2>
          <p className="text-xs sm:text-sm text-[#737373] mb-4 pl-4 leading-relaxed">
            Legal jargon is intentionally constructed to obscure, confuse, and protect the issuer. Employment contracts regularly bury restrictive covenants, unfair indemnities, and non-compete overreaches in impenetrable clauses.
          </p>
          
          <blockquote className="font-serif text-sm sm:text-base text-[#1A1A1A] italic pl-4 border-l-2 border-[#E5E5E5] ml-4">
            "We translate statutory complexity into high-contrast judicial truth, instantly."
          </blockquote>
        </div>
      </section>

      {/* Centered Protocol Section */}
      <section className="max-w-[850px] mx-auto py-12 border-t border-[#E5E5E5]">
        <div className="text-center mb-10">
          <span className="font-mono text-[11px] text-[#737373] uppercase tracking-widest block mb-1">
            The Protocol
          </span>
          <h2 className="font-serif text-2xl font-bold text-[#1A1A1A]">
            Three-Phase Analysis
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-xl p-6 shadow-xs flex flex-col justify-between">
            <div>
              <span className="font-mono text-[11px] text-[#737373] block mb-2">01. INGESTION</span>
              <h3 className="font-serif text-base font-bold text-[#1A1A1A] mb-2">Multi-Format Upload</h3>
              <p className="text-xs text-[#737373] leading-relaxed">
                Submit employment agreements as PDFs, scanned images (<span className="text-[#1A1A1A] font-mono">JPG/PNG</span>), or raw text. High-precision OCR normalizes the document structure.
              </p>
            </div>
          </div>

          <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-xl p-6 shadow-xs flex flex-col justify-between">
            <div>
              <span className="font-mono text-[11px] text-[#737373] block mb-2">02. EVALUATION</span>
              <h3 className="font-serif text-base font-bold text-[#1A1A1A] mb-2">Statutory Verdicts</h3>
              <p className="text-xs text-[#737373] leading-relaxed">
                Automated semantic splitting and vector comparisons against Indian jurisprudence. Clauses are assigned risk levels alongside exact statutory citations.
              </p>
            </div>
          </div>

          <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-xl p-6 shadow-xs flex flex-col justify-between">
            <div>
              <span className="font-mono text-[11px] text-[#737373] block mb-2">03. CONSULTATION</span>
              <h3 className="font-serif text-base font-bold text-[#1A1A1A] mb-2">Cross-Examination</h3>
              <p className="text-xs text-[#737373] leading-relaxed">
                Step into the witness box. Ask targeted questions about compensation or dispute resolution and get streaming responses grounded in statutory context.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
