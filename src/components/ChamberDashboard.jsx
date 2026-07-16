import React, { useState, useRef, useEffect } from 'react';

export default function ChamberDashboard({
  apiUrl,
  sessionData,
  setSessionData,
  onOpenChatWithQuestion
}) {
  const [activeTab, setActiveTab] = useState('upload'); // 'upload' | 'text' | 'review' | 'results'
  const [file, setFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  
  // OCR Review State
  const [extractedData, setExtractedData] = useState(null);
  const [editedText, setEditedText] = useState('');
  
  // Manual Text / Sample Brief State
  const [manualText, setManualText] = useState('');
  const [manualTitle, setManualTitle] = useState('Employment Agreement - Draft');

  // SSE Analysis Stream State
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState({ current: 0, total: 0 });
  const [contractSummary, setContractSummary] = useState('');
  const [clauses, setClauses] = useState([]);
  const [executiveSummary, setExecutiveSummary] = useState(null);
  const [filterRisk, setFilterRisk] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const fileInputRef = useRef(null);
  const resultsEndRef = useRef(null);

  // Load sample PDF file from public folder
  const handleLoadSamplePdf = async (autoAnalyze = false) => {
    setErrorMsg('');
    try {
      setUploading(true);
      const res = await fetch('/poisoned_employment_agreement.pdf');
      if (!res.ok) throw new Error('Could not fetch sample PDF from server.');
      const blob = await res.blob();
      const sampleFile = new File([blob], 'poisoned_employment_agreement.pdf', { type: 'application/pdf' });
      setFile(sampleFile);
      setUploading(false);
      
      if (autoAnalyze) {
        startSSEAnalysisWithFile(sampleFile);
      }
    } catch (err) {
      setUploading(false);
      setErrorMsg(`Failed to load sample PDF: ${err.message}`);
    }
  };

  // Sample Briefs
  const sampleBriefs = [
    {
      title: 'Senior Software Engineer Agreement (Tech Startup)',
      text: `EMPLOYMENT AGREEMENT
      
1. APPOINTMENT AND POSITION
The Company hereby appoints the Employee as Senior Software Engineer. The Employee agrees to devote full professional time and attention to the business of the Company.

2. COMPENSATION AND SALARY
The Employee shall receive a fixed base salary of INR 32,00,000 per annum, payable in equal monthly installments.

3. PROPRIETARY INFORMATION AND INTELLECTUAL PROPERTY
All software, code, inventions, and ideas developed by the Employee, whether during or outside working hours, using Company resources or personal equipment, shall be the sole and exclusive property of the Company worldwide and in perpetuity.

4. NON-COMPETE AND RESTRICTIVE COVENANTS
4.1 During the term of employment and for a period of thirty-six (36) months immediately following termination of employment for any reason whatsoever, the Employee shall not directly or indirectly engage in, advise, consult for, or be employed by any business entity worldwide that competes with the Company or any of its anticipated future products.
4.2 The Employee acknowledges that any breach of this clause causes irreparable harm and agrees to pay liquidated damages of INR 50,00,000 immediately upon demand.

5. NOTICE PERIOD AND TERMINATION
Either party may terminate this agreement by giving six (6) months written notice. However, during the probation period of twelve (12) months, the Company reserves the absolute right to terminate employment immediately without notice or assigning any cause whatsoever, while the Employee must serve mandatory three (3) months notice.

6. GOVERNING LAW AND DISPUTE RESOLUTION
This Agreement shall be governed by the laws of India. Courts in Bengaluru alone shall have exclusive jurisdiction.`
    },
    {
      title: 'Executive VP Service Agreement (Heavy Indemnity)',
      text: `EXECUTIVE SERVICE CONTRACT
      
1. DUTIES AND OBLIGATIONS
The Executive Vice President shall oversee global engineering operations and report directly to the Board of Directors.

2. ABSOLUTE INDEMNITY CLAUSE
The Executive hereby agrees to unconditionally indemnify, defend, and hold harmless the Company, its directors, investors, and affiliates against any and all claims, financial losses, regulatory penalties, or liabilities arising out of any business decision, software architecture failure, or operational error made by the Executive or their subordinates during their tenure, regardless of good faith or company authorization.

3. ARBITRATION AND WAIVER OF REMEDIES
Any dispute arising out of this agreement must be referred to sole arbitration by an arbitrator chosen exclusively by the Managing Director of the Company. The Executive explicitly waives their right to approach civil courts or seek statutory relief under the Industrial Disputes Act or labor codes.`
    }
  ];

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (selectedFile) => {
    setErrorMsg('');
    const ext = selectedFile.name.split('.').pop().toLowerCase();
    if (!['pdf', 'jpg', 'jpeg', 'png', 'txt'].includes(ext)) {
      setErrorMsg('Unsupported file format. Please upload PDF, JPG, PNG, or TXT.');
      return;
    }
    setFile(selectedFile);
  };

  const handleUploadForReview = async (fileToUse = null) => {
    const targetFile = fileToUse || file;
    if (!targetFile) return;
    setUploading(true);
    setErrorMsg('');
    
    const formData = new FormData();
    formData.append('file', targetFile);

    try {
      const response = await fetch(`${apiUrl}/api/upload`, {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.detail || `Upload failed with status ${response.status}`);
      }

      const data = await response.json();
      setExtractedData(data);
      setEditedText(data.extracted_text || '');
      setActiveTab('review');
    } catch (err) {
      setErrorMsg(err.message || 'Failed to upload document.');
    } finally {
      setUploading(false);
    }
  };

  const startSSEAnalysisWithFile = (targetFile) => {
    if (!targetFile) return;
    setFile(targetFile);
    startSSEAnalysis('file', '', '', targetFile);
  };

  const startSSEAnalysis = (mode = 'text', textToAnalyze = '', titleToUse = '', customFile = null) => {
    const targetFile = customFile || file;
    const targetText = textToAnalyze || editedText || manualText;
    const targetTitle = titleToUse || (targetFile ? targetFile.name : manualTitle);

    setErrorMsg('');
    setContractSummary('');
    setClauses([]);
    setExecutiveSummary(null);
    setAnalyzing(true);
    setActiveTab('results');
    setAnalysisProgress({ current: 0, total: 0 });

    // If text analysis, first grab clause previews immediately so user sees them instantly
    if (mode === 'text' && targetText) {
      fetch(`${apiUrl}/api/preview/text`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contract_text: targetText,
          filename: targetTitle,
          session_id: ''
        })
      })
      .then((res) => res.json())
      .then((data) => {
        if (data.clauses && Array.isArray(data.clauses)) {
          setAnalysisProgress({ current: 0, total: data.total_clauses || data.clauses.length });
          const initialPreviewList = data.clauses.map((clauseStr, idx) => ({
            clause_number: idx + 1,
            clause_title: `Clause ${idx + 1} (Evaluating...)`,
            clause_text: clauseStr,
            risk_level: 'EVALUATING',
            explanation: 'Groq Llama-3.3-70B LPU is computing statutory risk and vector citations for this clause...',
            recommendation: 'Please wait, high-speed streaming in progress...',
            relevant_laws: []
          }));
          setClauses(initialPreviewList);
        }
      })
      .catch((e) => console.warn('Preview fast-load note:', e));
    }

    const endpoint = mode === 'file' ? `${apiUrl}/api/analyze` : `${apiUrl}/api/analyze/text`;
    
    let fetchOptions;
    if (mode === 'file') {
      const formData = new FormData();
      formData.append('file', targetFile);
      fetchOptions = { method: 'POST', body: formData };
    } else {
      fetchOptions = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contract_text: targetText,
          filename: targetTitle,
          session_id: ''
        })
      };
    }

    fetch(endpoint, fetchOptions)
      .then(async (response) => {
        if (!response.ok) {
          const errData = await response.json().catch(() => ({}));
          throw new Error(errData.detail || `Server returned status ${response.status}`);
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder('utf-8');
        let buffer = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n\n');
          buffer = lines.pop() || '';

          for (const line of lines) {
            if (line.startsWith('data: ')) {
              const jsonStr = line.slice(6).trim();
              if (!jsonStr) continue;
              try {
                const eventData = JSON.parse(jsonStr);
                handleSSEEvent(eventData, targetFile ? targetFile.name : targetTitle);
              } catch (e) {
                console.warn('Malformed SSE JSON:', jsonStr);
              }
            }
          }
        }
      })
      .catch((err) => {
        setErrorMsg(`Analysis Error: ${err.message}`);
        setAnalyzing(false);
      });
  };

  const handleSSEEvent = (event, docFilename) => {
    if (event.type === 'init') {
      setAnalysisProgress({ current: 0, total: event.total_clauses });
      if (event.session_id) {
        setSessionData({
          sessionId: event.session_id,
          filename: docFilename || (file ? file.name : manualTitle),
          totalClauses: event.total_clauses
        });
      }
    } else if (event.type === 'summary') {
      setContractSummary(event.text);
    } else if (event.type === 'clause') {
      // Ensure clause_text is preserved directly from event.clause or event.analysis
      const enrichedAnalysis = {
        ...event.analysis,
        clause_text: event.clause || event.analysis?.clause_text || event.analysis?.text || 'No raw text provided',
        clause_number: event.index !== undefined ? event.index + 1 : (event.analysis?.clause_number || 1),
      };

      setClauses((prev) => {
        // If we preloaded previews via /api/preview/text, replace the exact slot at event.index
        if (event.index !== undefined && prev[event.index] && prev[event.index].risk_level === 'EVALUATING') {
          const updated = [...prev];
          updated[event.index] = enrichedAnalysis;
          return updated;
        }
        // Otherwise append
        return [...prev, enrichedAnalysis];
      });
      setAnalysisProgress((prev) => ({ ...prev, current: prev.current + 1 }));
    } else if (event.type === 'executive_summary') {
      setExecutiveSummary(event.summary);
    } else if (event.type === 'done') {
      setAnalyzing(false);
    } else if (event.type === 'error') {
      setErrorMsg(event.text || 'Error occurred during streaming analysis.');
      setAnalyzing(false);
    }
  };

  const riskCounts = clauses.reduce(
    (acc, c) => {
      const level = (c.risk_level || 'SAFE').toUpperCase();
      acc[level] = (acc[level] || 0) + 1;
      return acc;
    },
    { HIGH: 0, MEDIUM: 0, LOW: 0, SAFE: 0, EVALUATING: 0 }
  );

  const filteredClauses = clauses.filter((c) => {
    const matchesRisk = filterRisk === 'ALL' || (c.risk_level || 'SAFE').toUpperCase() === filterRisk;
    const matchesSearch = !searchQuery || 
      (c.clause_title && c.clause_title.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (c.clause_text && c.clause_text.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (c.explanation && c.explanation.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesRisk && matchesSearch;
  });

  return (
    <div className="flex-1 max-w-[850px] mx-auto px-4 py-8 flex flex-col w-full">
      
      {/* Top Controls & Navigation Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6 pb-4 border-b border-[#E5E5E5]">
        <div>
          <h2 className="font-serif text-lg md:text-xl font-bold text-[#1A1A1A] flex items-center gap-2">
            The Chamber Suite
            {sessionData && sessionData.filename && (
              <span className="text-xs font-sans font-normal px-2 py-0.5 rounded bg-[#FAFAFA] border border-[#E5E5E5] text-[#737373] flex items-center gap-1">
                <span className="material-symbols-outlined text-xs">description</span>
                {sessionData.filename}
              </span>
            )}
          </h2>
          <p className="text-xs text-[#737373] mt-0.5">
            High-contrast clause evaluation powered by Groq LPU & BGE vector retrieval.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex rounded-lg bg-[#FAFAFA] p-1 border border-[#E5E5E5] self-stretch sm:self-auto">
          <button
            onClick={() => setActiveTab('upload')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all flex items-center gap-1.5 ${
              activeTab === 'upload'
                ? 'bg-[#111111] text-[#FFFFFF] shadow-xs'
                : 'text-[#737373] hover:text-[#1A1A1A]'
            }`}
          >
            Upload
          </button>
          <button
            onClick={() => setActiveTab('text')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all flex items-center gap-1.5 ${
              activeTab === 'text'
                ? 'bg-[#111111] text-[#FFFFFF] shadow-xs'
                : 'text-[#737373] hover:text-[#1A1A1A]'
            }`}
          >
            Sample Briefs
          </button>
          {extractedData && (
            <button
              onClick={() => setActiveTab('review')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all flex items-center gap-1.5 ${
                activeTab === 'review'
                  ? 'bg-[#111111] text-[#FFFFFF] shadow-xs'
                  : 'text-[#737373] hover:text-[#1A1A1A]'
              }`}
            >
              OCR Review
            </button>
          )}
          {(clauses.length > 0 || analyzing) && (
            <button
              onClick={() => setActiveTab('results')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all flex items-center gap-1.5 ${
                activeTab === 'results'
                  ? 'bg-[#111111] text-[#FFFFFF] shadow-xs'
                  : 'text-[#737373] hover:text-[#1A1A1A]'
              }`}
            >
              Verdicts ({clauses.length})
            </button>
          )}
        </div>
      </div>

      {/* Global Error Notice */}
      {errorMsg && (
        <div className="mb-4 p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 flex items-start gap-2.5 text-xs">
          <span className="material-symbols-outlined text-rose-600 mt-0.5 text-sm">error</span>
          <div className="flex-1">{errorMsg}</div>
          <button onClick={() => setErrorMsg('')} className="text-rose-600 hover:text-rose-900">
            <span className="material-symbols-outlined text-xs">close</span>
          </button>
        </div>
      )}

      {/* TAB 1: UPLOAD DOCUMENT (Centered) */}
      {activeTab === 'upload' && (
        <div className="w-full py-6 space-y-6">
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`glass-panel border-dashed border-2 rounded-xl p-10 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-200 ${
              dragActive
                ? 'border-[#111111] bg-[#FAFAFA]'
                : file
                ? 'border-[#111111] bg-[#FAFAFA]'
                : 'border-[#E5E5E5] hover:border-[#737373] hover:bg-[#FAFAFA]'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.jpg,.jpeg,.png,.txt"
              onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
              className="hidden"
            />

            <div className="w-12 h-12 rounded-lg bg-[#FAFAFA] border border-[#E5E5E5] flex items-center justify-center mb-4 text-[#111111]">
              <span className="material-symbols-outlined text-2xl">
                {file ? 'check_circle' : 'cloud_upload'}
              </span>
            </div>

            {file ? (
              <div>
                <h3 className="font-serif text-base font-bold text-[#1A1A1A] mb-1">{file.name}</h3>
                <p className="font-mono text-xs text-[#737373] mb-5">
                  {(file.size / 1024 / 1024).toFixed(2)} MB • {file.name.split('.').pop().toUpperCase()} ready
                </p>
              </div>
            ) : (
              <div>
                <h3 className="font-serif text-base font-bold text-[#1A1A1A] mb-1">Upload Brief / Agreement</h3>
                <p className="text-xs text-[#737373] mb-5 max-w-sm">
                  Drag and drop your legal contract here, or click to browse. Supports <span className="font-mono text-[#1A1A1A]">.PDF, .JPG, .PNG, .TXT</span>.
                </p>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {file && (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleUploadForReview();
                    }}
                    disabled={uploading}
                    className="px-5 py-2.5 bg-[#111111] text-[#FFFFFF] font-medium rounded-lg text-xs hover:bg-[#262626] transition-all flex items-center gap-1.5 shadow-xs disabled:opacity-50"
                  >
                    {uploading ? (
                      <>
                        <span className="material-symbols-outlined animate-spin text-sm">sync</span>
                        Extracting OCR...
                      </>
                    ) : (
                      <>
                        <span className="material-symbols-outlined text-sm">document_scanner</span>
                        Review & OCR Verify
                      </>
                    )}
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (file.name.endsWith('.pdf')) {
                        startSSEAnalysis('file');
                      } else {
                        handleUploadForReview();
                      }
                    }}
                    disabled={uploading}
                    className="px-5 py-2.5 bg-[#FFFFFF] border border-[#E5E5E5] text-[#1A1A1A] font-medium rounded-lg text-xs hover:bg-[#FAFAFA] transition-all flex items-center gap-1.5"
                  >
                    <span className="material-symbols-outlined text-sm">bolt</span>
                    Direct Instant Analysis
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Instant Sample PDF Test Card */}
          <div className="glass-panel rounded-xl p-5 border-l-3 border-[#111111] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-[#111111] text-[#FFFFFF] font-medium">
                  Instant Test PDF
                </span>
                <span className="font-mono text-[11px] text-[#737373]">poisoned_employment_agreement.pdf</span>
              </div>
              <h4 className="font-serif text-sm font-bold text-[#1A1A1A]">
                Want to test immediately without uploading?
              </h4>
              <p className="text-xs text-[#737373] mt-0.5 leading-relaxed">
                Pre-loaded with intentional restrictive covenants, perpetual IP forfeitures, and 50L liquidated damages.
              </p>
            </div>

            <div className="flex items-center gap-2 self-stretch sm:self-auto justify-end">
              <button
                onClick={() => handleLoadSamplePdf(true)}
                disabled={uploading}
                className="px-4 py-2 bg-[#111111] text-[#FFFFFF] rounded-lg text-xs font-medium hover:bg-[#262626] transition-all flex items-center gap-1.5 shadow-xs shrink-0"
              >
                <span className="material-symbols-outlined text-sm">bolt</span>
                Instant Analyze PDF
              </button>
              <button
                onClick={() => handleLoadSamplePdf(false)}
                disabled={uploading}
                className="px-3.5 py-2 bg-[#FFFFFF] border border-[#E5E5E5] text-[#1A1A1A] rounded-lg text-xs font-medium hover:bg-[#FAFAFA] transition-all flex items-center gap-1 shrink-0"
              >
                <span className="material-symbols-outlined text-sm">attach_file</span>
                Load to Editor
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MANUAL TEXT & SAMPLE BRIEFS (Centered Layout) */}
      {activeTab === 'text' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          {/* Sample Selector */}
          <div className="space-y-3">
            <div className="glass-panel rounded-xl p-5">
              <h3 className="font-serif text-sm font-bold text-[#1A1A1A] mb-1 flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[#111111] text-base">bookmark</span>
                Sample Briefs
              </h3>
              <p className="text-xs text-[#737373] mb-3">
                Select a benchmark contract to populate the chamber editor:
              </p>

              <div className="space-y-2">
                {sampleBriefs.map((sample, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setManualTitle(sample.title);
                      setManualText(sample.text);
                    }}
                    className={`w-full text-left p-3 rounded-lg border transition-all ${
                      manualTitle === sample.title
                        ? 'bg-[#111111] border-[#111111] text-[#FFFFFF]'
                        : 'bg-[#FAFAFA] border-[#E5E5E5] hover:border-[#737373] text-[#737373]'
                    }`}
                  >
                    <div className="font-medium text-xs mb-1 truncate">{sample.title}</div>
                    <div className="text-[10px] font-mono opacity-80 truncate">{sample.text.slice(0, 70)}...</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Text Editor */}
          <div className="md:col-span-2 glass-panel rounded-xl p-5 flex flex-col">
            <div className="flex justify-between items-center mb-3 pb-2 border-b border-[#E5E5E5]">
              <input
                type="text"
                value={manualTitle}
                onChange={(e) => setManualTitle(e.target.value)}
                placeholder="Document Title..."
                className="bg-transparent font-serif text-sm font-bold text-[#1A1A1A] focus:outline-none w-2/3"
              />
              <span className="font-mono text-[11px] text-[#737373]">
                {manualText.length} chars
              </span>
            </div>

            <textarea
              value={manualText}
              onChange={(e) => setManualText(e.target.value)}
              placeholder="Paste contract or agreement text here..."
              className="flex-1 min-h-[300px] bg-[#FAFAFA] border border-[#E5E5E5] rounded-lg p-3 text-xs font-mono text-[#1A1A1A] leading-relaxed focus:outline-none focus:border-[#111111] resize-none mb-4"
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setManualText('')}
                className="px-3 py-1.5 rounded-md bg-[#FAFAFA] border border-[#E5E5E5] text-xs text-[#737373] hover:text-[#1A1A1A]"
              >
                Clear
              </button>
              <button
                onClick={() => startSSEAnalysis('text', manualText, manualTitle)}
                disabled={!manualText.trim() || analyzing}
                className="px-5 py-1.5 bg-[#111111] text-[#FFFFFF] font-medium text-xs rounded-md hover:bg-[#262626] transition-all flex items-center gap-1.5 shadow-xs disabled:opacity-50"
              >
                <span className="material-symbols-outlined text-sm">gavel</span>
                Run Analysis
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: OCR REVIEW & VERIFICATION (Centered Layout) */}
      {activeTab === 'review' && extractedData && (
        <div className="glass-panel rounded-xl p-6 w-full">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4 pb-4 border-b border-[#E5E5E5]">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#1A1A1A] bg-[#FAFAFA] px-2 py-0.5 rounded border border-[#E5E5E5]">
                  Exhibit • {extractedData.document_type}
                </span>
                {extractedData.ocr_confidence !== null && (
                  <span className="font-mono text-[11px] px-2 py-0.5 rounded border bg-[#FAFAFA] border-[#E5E5E5] text-[#111111] font-medium">
                    OCR Confidence: {extractedData.ocr_confidence}%
                  </span>
                )}
              </div>
              <h3 className="font-serif text-base font-bold text-[#1A1A1A]">Extracted Document Verification</h3>
            </div>

            <button
              onClick={() => startSSEAnalysis('text', editedText, file ? file.name : 'Extracted Document')}
              className="px-5 py-2 bg-[#111111] text-[#FFFFFF] font-medium rounded-lg text-xs hover:bg-[#262626] transition-all flex items-center gap-1.5 shadow-xs"
            >
              <span className="material-symbols-outlined text-sm">check</span>
              Confirm & Run Analysis
            </button>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-[#737373] flex justify-between">
              <span>Review/edit OCR text:</span>
              <span>{editedText.length} chars</span>
            </label>
            <textarea
              value={editedText}
              onChange={(e) => setEditedText(e.target.value)}
              className="w-full h-[400px] bg-[#FAFAFA] border border-[#E5E5E5] rounded-lg p-4 text-xs font-mono text-[#1A1A1A] leading-relaxed focus:outline-none focus:border-[#111111]"
            />
          </div>
        </div>
      )}

      {/* TAB 4: SSE VERDICT RESULTS ("THE VERDICT" - Centered & Refined Typography) */}
      {activeTab === 'results' && (
        <div className="w-full space-y-6">
          
          {/* Status Header */}
          <div className="glass-panel rounded-xl p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-l-3 border-[#111111]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-md bg-[#FAFAFA] border border-[#E5E5E5] flex items-center justify-center text-[#111111]">
                <span className={`material-symbols-outlined text-lg ${analyzing ? 'animate-spin' : ''}`}>
                  {analyzing ? 'sync' : 'check'}
                </span>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-serif text-base font-bold text-[#1A1A1A]">
                    {analyzing ? 'Judicial LPU Analysis in Progress...' : 'Statutory Analysis Completed'}
                  </h3>
                </div>
                <p className="text-xs text-[#737373] mt-0.5">
                  {analyzing
                    ? `Streaming clause ${analysisProgress.current} of ${analysisProgress.total || '?'}`
                    : `Evaluated ${clauses.length} clauses against statutory provisions.`}
                </p>
              </div>
            </div>

            {/* Risk Filters */}
            <div className="flex flex-wrap items-center gap-1.5 self-stretch sm:self-auto justify-end">
              <button
                onClick={() => setFilterRisk('ALL')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-medium border transition-all ${
                  filterRisk === 'ALL'
                    ? 'bg-[#111111] text-[#FFFFFF] border-[#111111]'
                    : 'bg-[#FAFAFA] text-[#737373] border-[#E5E5E5] hover:border-[#737373]'
                }`}
              >
                ALL ({clauses.length})
              </button>
              <button
                onClick={() => setFilterRisk('HIGH')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-medium border transition-all ${
                  filterRisk === 'HIGH'
                    ? 'bg-[#111111] text-[#FFFFFF] border-[#111111]'
                    : 'bg-[#FAFAFA] text-[#1A1A1A] border-[#E5E5E5] hover:border-[#111111]'
                }`}
              >
                HIGH ({riskCounts.HIGH})
              </button>
              <button
                onClick={() => setFilterRisk('MEDIUM')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-medium border transition-all ${
                  filterRisk === 'MEDIUM'
                    ? 'bg-[#737373] text-[#FFFFFF] border-[#737373]'
                    : 'bg-[#FAFAFA] text-[#737373] border-[#E5E5E5]'
                }`}
              >
                MEDIUM ({riskCounts.MEDIUM})
              </button>
              <button
                onClick={() => setFilterRisk('LOW')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-medium border transition-all ${
                  filterRisk === 'LOW'
                    ? 'bg-[#A3A3A3] text-[#FFFFFF] border-[#A3A3A3]'
                    : 'bg-[#FAFAFA] text-[#737373] border-[#E5E5E5]'
                }`}
              >
                LOW ({riskCounts.LOW})
              </button>
              <button
                onClick={() => setFilterRisk('SAFE')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-medium border transition-all ${
                  filterRisk === 'SAFE'
                    ? 'bg-[#E5E5E5] text-[#1A1A1A] border-[#E5E5E5]'
                    : 'bg-[#FAFAFA] text-[#737373] border-[#E5E5E5]'
                }`}
              >
                SAFE ({riskCounts.SAFE})
              </button>
            </div>
          </div>

          {/* Progress Bar during Streaming */}
          {analyzing && analysisProgress.total > 0 && (
            <div className="w-full bg-[#E5E5E5] rounded-full h-1 overflow-hidden">
              <div
                className="bg-[#111111] h-full transition-all duration-300"
                style={{ width: `${Math.min(100, (analysisProgress.current / analysisProgress.total) * 100)}%` }}
              ></div>
            </div>
          )}

          {/* Document Summary Card */}
          {contractSummary && (
            <div className="glass-panel rounded-xl p-5 border-t-2 border-t-[#111111]">
              <div className="flex items-center gap-1.5 mb-2">
                <span className="material-symbols-outlined text-[#111111] text-base">summarize</span>
                <h4 className="font-serif text-sm font-bold text-[#1A1A1A] uppercase tracking-wider">
                  Document Briefing
                </h4>
              </div>
              <p className="text-xs sm:text-sm text-[#1A1A1A] leading-relaxed font-normal whitespace-pre-line">
                {contractSummary}
              </p>
            </div>
          )}

          {/* Search Bar */}
          {clauses.length > 0 && (
            <div className="flex items-center justify-between gap-3">
              <div className="relative flex-1">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#737373]">
                  search
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter clauses by keywords or risks..."
                  className="w-full bg-[#FFFFFF] border border-[#E5E5E5] rounded-lg pl-9 pr-3 py-2 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#111111]"
                />
              </div>
              <span className="text-[11px] font-mono text-[#737373]">
                {filteredClauses.length} of {clauses.length}
              </span>
            </div>
          )}

          {/* Centered Clause Verdict Cards List with Prominent Previews */}
          <div className="space-y-4">
            {filteredClauses.map((item, idx) => {
              const risk = (item.risk_level || 'SAFE').toUpperCase();
              let borderClass = 'verdict-card-safe';
              let badgeStyle = 'bg-[#FAFAFA] text-[#737373] border-[#E5E5E5]';
              if (risk === 'HIGH') {
                borderClass = 'verdict-card-high';
                badgeStyle = 'bg-[#111111] text-[#FFFFFF] border-[#111111] font-semibold';
              } else if (risk === 'MEDIUM') {
                borderClass = 'verdict-card-medium';
                badgeStyle = 'bg-[#FAFAFA] text-[#1A1A1A] border-[#737373] font-medium';
              } else if (risk === 'LOW') {
                borderClass = 'verdict-card-low';
                badgeStyle = 'bg-[#FAFAFA] text-[#737373] border-[#E5E5E5]';
              } else if (risk === 'EVALUATING') {
                borderClass = 'border-amber-400 bg-amber-50/10';
                badgeStyle = 'bg-amber-400 text-black border-amber-500 font-semibold animate-pulse';
              }

              const rawClauseSnippet = item.clause_text || item.text || item.clause || 'No clause snippet provided.';

              return (
                <div key={idx} className={`verdict-card rounded-xl p-5 ${borderClass}`}>
                  
                  {/* Top Row: Title, Number, Risk Pill */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-3 border-b border-[#E5E5E5] pb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-[11px] text-[#737373] uppercase tracking-wider">
                          Section {item.clause_number || idx + 1}
                        </span>
                        {item.violation_types && item.violation_types.length > 0 && (
                          <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#FAFAFA] text-[#1A1A1A] border border-[#E5E5E5] font-medium">
                            {item.violation_types.join(' • ')}
                          </span>
                        )}
                      </div>
                      <h3 className="font-serif text-base sm:text-lg font-bold text-[#1A1A1A]">
                        {item.clause_title || item.title || `Clause ${idx + 1}`}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono uppercase border ${badgeStyle}`}>
                        Risk: {risk}
                      </span>
                      {risk !== 'EVALUATING' && (
                        <button
                          onClick={() => onOpenChatWithQuestion(`Regarding Section ${item.clause_number || idx + 1} (${item.clause_title || 'Clause'}): "${rawClauseSnippet}". ${item.explanation || ''} How should we renegotiate or draft a safer version of this clause under Indian law?`)}
                          className="px-2.5 py-1 rounded-md bg-[#FAFAFA] hover:bg-[#111111] hover:text-[#FFFFFF] text-[#1A1A1A] text-[11px] font-medium transition-all flex items-center gap-1 border border-[#E5E5E5]"
                        >
                          <span className="material-symbols-outlined text-xs">gavel</span>
                          Examine
                        </button>
                      )}
                    </div>
                  </div>

                  {/* PROMINENT RAW CLAUSE PREVIEW BOX */}
                  <div className="mb-4 p-3.5 rounded-lg bg-[#FAFAFA] border border-[#E5E5E5] shadow-2xs">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#111111] font-bold flex items-center gap-1">
                        <span className="material-symbols-outlined text-xs">description</span>
                        Original Clause Preview
                      </span>
                      <span className="text-[10px] font-mono text-[#737373]">{rawClauseSnippet.length} chars</span>
                    </div>
                    <p className="text-xs font-mono text-[#1A1A1A] italic leading-relaxed whitespace-pre-line bg-white p-2.5 rounded border border-[#E5E5E5]/60">
                      "{rawClauseSnippet}"
                    </p>
                  </div>

                  {/* The Verdict Section */}
                  <div className="mb-4">
                    <h4 className="font-mono text-[11px] font-bold text-[#1A1A1A] uppercase tracking-wider mb-1 flex items-center gap-1">
                      <span className="material-symbols-outlined text-xs">balance</span>
                      Statutory Verdict
                    </h4>
                    <p className="font-serif text-sm sm:text-base text-[#1A1A1A] leading-relaxed font-normal">
                      {item.explanation || item.ai_verdict || item.verdict || 'No detailed verdict provided.'}
                    </p>
                  </div>

                  {/* Recommendation & Citations */}
                  {risk !== 'EVALUATING' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-[#E5E5E5]">
                      {item.recommendation && (
                        <div className="p-3 rounded-lg bg-[#FAFAFA] border border-[#E5E5E5]">
                          <div className="text-xs font-semibold text-[#1A1A1A] mb-1 flex items-center gap-1">
                            <span className="material-symbols-outlined text-xs">lightbulb</span>
                            Recommendation
                          </div>
                          <p className="text-xs text-[#737373] leading-relaxed">
                            {item.recommendation}
                          </p>
                        </div>
                      )}

                      {(item.relevant_laws || item.legal_citations) && (item.relevant_laws || item.legal_citations).length > 0 && (
                        <div className="p-3 rounded-lg bg-[#FAFAFA] border border-[#E5E5E5]">
                          <div className="text-xs font-semibold text-[#1A1A1A] mb-1 flex items-center gap-1">
                            <span className="material-symbols-outlined text-xs">menu_book</span>
                            Statutory Citations
                          </div>
                          <div className="space-y-1">
                            {(item.relevant_laws || item.legal_citations).map((law, lIdx) => (
                              <div key={lIdx} className="text-xs text-[#737373] flex items-start gap-1 font-mono">
                                <span className="text-[#1A1A1A] font-bold">§</span>
                                <span>
                                  {typeof law === 'string' ? law : `${law.law_name || 'Indian Law'} • ${law.section || ''}`}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Executive Summary Panel at Bottom */}
          {executiveSummary && (
            <div className="glass-panel rounded-xl p-6 border-t-3 border-t-[#111111] mt-8">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-8 h-8 rounded-md bg-[#111111] text-[#FFFFFF] flex items-center justify-center font-bold">
                  <span className="material-symbols-outlined text-base">workspace_premium</span>
                </div>
                <div>
                  <div className="font-mono text-[11px] text-[#737373] uppercase tracking-wider font-semibold">
                    Synthesis
                  </div>
                  <h3 className="font-serif text-base sm:text-lg font-bold text-[#1A1A1A]">Executive Summary</h3>
                </div>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-[#1A1A1A] leading-relaxed">
                {typeof executiveSummary === 'string' ? (
                  <p className="whitespace-pre-line">{executiveSummary}</p>
                ) : (
                  <>
                    {executiveSummary.overview && <p>{executiveSummary.overview}</p>}
                    {executiveSummary.key_risks && (
                      <div className="p-3 rounded-lg bg-[#FAFAFA] border border-[#E5E5E5]">
                        <h5 className="font-semibold text-[#1A1A1A] mb-1">Critical Risks:</h5>
                        <ul className="list-disc list-inside space-y-1 text-xs text-[#737373]">
                          {Array.isArray(executiveSummary.key_risks)
                            ? executiveSummary.key_risks.map((kr, idx) => <li key={idx}>{kr}</li>)
                            : <li>{JSON.stringify(executiveSummary.key_risks)}</li>}
                        </ul>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          )}

          <div ref={resultsEndRef} />
        </div>
      )}
    </div>
  );
}
