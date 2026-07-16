import React from 'react';

export default function LandingPage({ onStartAnalysis, onViewKB }) {
  // Directly trigger instant test of sample PDF
  const handleInstantPdfTest = () => {
    onStartAnalysis();
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#1A1A1A] py-12 px-4 md:px-8">
      
      {/* Centered Hero Section */}
      <section className="max-w-[850px] mx-auto text-center flex flex-col items-center pt-8 pb-16">
        
        {/* Minimal Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FFFFFF] border border-[#E5E5E5] rounded-full mb-6 shadow-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-[#111111]"></span>
          <span className="font-mono text-[11px] text-[#737373] tracking-wide uppercase font-medium">
            Groq Llama-3.3-70B LPU • BAAI/BGE-Base • High-Speed SSE RAG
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

        {/* Primary Action Triggers + Sample PDF Button */}
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto justify-center">
          <button
            onClick={onStartAnalysis}
            className="px-6 py-2.5 bg-[#111111] text-[#FFFFFF] font-medium text-xs sm:text-sm rounded-lg hover:bg-[#262626] transition-all flex items-center justify-center gap-2 shadow-xs"
          >
            Enter The Chamber
            <span className="material-symbols-outlined text-base">arrow_forward</span>
          </button>

          <button
            onClick={handleInstantPdfTest}
            className="px-5 py-2.5 bg-[#FFFFFF] border border-[#111111] text-[#111111] font-medium text-xs sm:text-sm rounded-lg hover:bg-[#111111] hover:text-[#FFFFFF] transition-all flex items-center justify-center gap-2 shadow-2xs"
            title="Instant test using pre-loaded poisoned_employment_agreement.pdf"
          >
            <span className="material-symbols-outlined text-base">bolt</span>
            Test Sample PDF
          </button>

          <button
            onClick={onViewKB}
            className="px-5 py-2.5 bg-[#FFFFFF] border border-[#E5E5E5] text-[#1A1A1A] font-medium text-xs sm:text-sm rounded-lg hover:bg-[#FAFAFA] transition-all flex items-center justify-center gap-2"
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
            <h4 className="text-xs font-semibold text-[#1A1A1A]">Real-Time SSE Stream</h4>
            <p className="text-[11px] text-[#737373] mt-0.5">350+ tokens/sec live clause token evaluations</p>
          </div>
          <div className="p-4 bg-[#FFFFFF] border border-[#E5E5E5] rounded-lg">
            <span className="material-symbols-outlined text-[#111111] text-xl mb-2 block">gavel</span>
            <h4 className="text-xs font-semibold text-[#1A1A1A]">Cross-Examination</h4>
            <p className="text-[11px] text-[#737373] mt-0.5">Interactive Q&A backed by exact citations</p>
          </div>
        </div>
      </section>

      {/* NEW: ARCHITECTURAL BENCHMARK & PERFORMANCE COMPARISON TABLE */}
      <section className="max-w-[850px] mx-auto py-12 border-t border-[#E5E5E5]">
        <div className="bg-[#FFFFFF] border border-[#E5E5E5] rounded-xl p-8 shadow-xs">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-6 pb-4 border-b border-[#E5E5E5]">
            <div>
              <span className="font-mono text-[11px] text-[#111111] uppercase tracking-wider font-bold block mb-1">
                Architectural Upgrade Benchmark
              </span>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1A1A1A]">
                Performance Comparison: Before vs. After
              </h2>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#111111] text-[#FFFFFF] font-mono text-xs font-medium">
              80x Faster TTFT
            </span>
          </div>

          {/* Metrics Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#E5E5E5] text-[#737373] font-mono text-[11px] uppercase tracking-wider bg-[#FAFAFA]">
                  <th className="py-3 px-3">Metric / Endpoint</th>
                  <th className="py-3 px-3">Legacy Setup (Gemini + Remote Embed)</th>
                  <th className="py-3 px-3 text-[#111111] font-bold">New Setup (Groq LPU + Local CPU Embed)</th>
                  <th className="py-3 px-3">Speedup & Impact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E5E5] font-sans">
                <tr className="hover:bg-[#FAFAFA]/50">
                  <td className="py-3 px-3 font-semibold text-[#1A1A1A] font-mono">/api/chat TTFT (Visual start)</td>
                  <td className="py-3 px-3 text-[#737373]">26.7 seconds <span className="block text-[10px] opacity-75">(Blocked until 100% finished)</span></td>
                  <td className="py-3 px-3 font-bold text-[#111111] bg-[#FAFAFA]">~0.2 to 0.4 seconds <span className="block text-[10px] font-normal text-[#737373]">(Streaming via SSE)</span></td>
                  <td className="py-3 px-3 font-medium text-[#1A1A1A]">~80x to 90x faster! <span className="block text-[10px] text-[#737373]">Answer starts typing immediately</span></td>
                </tr>
                <tr className="hover:bg-[#FAFAFA]/50">
                  <td className="py-3 px-3 font-semibold text-[#1A1A1A] font-mono">/api/chat Total Completion</td>
                  <td className="py-3 px-3 text-[#737373]">~26.7 seconds <span className="block text-[10px] opacity-75">(~60 tokens/sec)</span></td>
                  <td className="py-3 px-3 font-bold text-[#111111] bg-[#FAFAFA]">~1.2 to 2.5 seconds <span className="block text-[10px] font-normal text-[#737373]">(~350+ tokens/sec on Groq LPU)</span></td>
                  <td className="py-3 px-3 font-medium text-[#1A1A1A]">~10x to 20x faster <span className="block text-[10px] text-[#737373]">Total generation time</span></td>
                </tr>
                <tr className="hover:bg-[#FAFAFA]/50">
                  <td className="py-3 px-3 font-semibold text-[#1A1A1A] font-mono">Embedding Speed (smart_retrieve)</td>
                  <td className="py-3 px-3 text-[#737373]">~600ms – 1,200ms <span className="block text-[10px] opacity-75">(Remote API calls)</span></td>
                  <td className="py-3 px-3 font-bold text-[#111111] bg-[#FAFAFA]">~10ms – 30ms <span className="block text-[10px] font-normal text-[#737373]">(Zero network latency, in-memory)</span></td>
                  <td className="py-3 px-3 font-medium text-[#1A1A1A]">~40x faster embeddings <span className="block text-[10px] text-[#737373]">+ $0 API cost</span></td>
                </tr>
                <tr className="hover:bg-[#FAFAFA]/50">
                  <td className="py-3 px-3 font-semibold text-[#1A1A1A] font-mono">/api/analyze (Full Document)</td>
                  <td className="py-3 px-3 text-[#737373]">~12 – 20 seconds total <span className="block text-[10px] opacity-75">(Waiting on remote embeddings)</span></td>
                  <td className="py-3 px-3 font-bold text-[#111111] bg-[#FAFAFA]">~3 – 5 seconds total <span className="block text-[10px] font-normal text-[#737373]">(First clause appears in &lt;1 sec)</span></td>
                  <td className="py-3 px-3 font-medium text-[#1A1A1A]">~4x faster overall <span className="block text-[10px] text-[#737373]">Sequential SSE clause verdicts</span></td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Why Each Upgrade Slashes Latency */}
          <div className="mt-8 pt-6 border-t border-[#E5E5E5] grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 rounded-lg bg-[#FAFAFA] border border-[#E5E5E5]">
              <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-[#111111] text-lg">bolt</span>
                <h4 className="font-serif text-sm font-bold text-[#1A1A1A]">
                  1. Groq LPUs (`Llama-3.3-70B`)
                </h4>
              </div>
              <p className="text-xs text-[#737373] leading-relaxed">
                Groq runs on custom Language Processing Units rather than standard GPUs, delivering ultra-high inference speeds of <span className="text-[#1A1A1A] font-mono font-semibold">300 to 1,000+ tokens/sec</span>. Generating structured JSON (`ClauseAnalysis`) and detailed statutory reasoning finishes in a fraction of a second.
              </p>
            </div>

            <div className="p-4 rounded-lg bg-[#FAFAFA] border border-[#E5E5E5]">
              <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-[#111111] text-lg">memory</span>
                <h4 className="font-serif text-sm font-bold text-[#1A1A1A]">
                  2. Local CPU Embeddings (`bge-base-en`)
                </h4>
              </div>
              <p className="text-xs text-[#737373] leading-relaxed">
                By loading the `bge-base-en-v1.5` (~130MB) model once into the Python worker process, every vector lookup against FAISS executes in memory in <span className="text-[#1A1A1A] font-mono font-semibold">~15 milliseconds</span> with zero network calls and zero API rate-limit delays.
              </p>
            </div>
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
