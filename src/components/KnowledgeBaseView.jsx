import React, { useState, useEffect } from 'react';

export default function KnowledgeBaseView({ apiUrl }) {
  const [stats, setStats] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSource, setSelectedSource] = useState('ALL');

  useEffect(() => {
    fetchKBData();
  }, [apiUrl]);

  const fetchKBData = async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const [statsRes, docsRes] = await Promise.all([
        fetch(`${apiUrl}/api/kb/stats`),
        fetch(`${apiUrl}/api/kb`)
      ]);

      if (!statsRes.ok || !docsRes.ok) {
        throw new Error('Unable to connect to Statutory Knowledge Base endpoint.');
      }

      const statsData = await statsRes.json();
      const docsData = await docsRes.json();

      setStats(statsData);
      setDocuments(docsData);
    } catch (err) {
      setErrorMsg(err.message || 'Failed to load Knowledge Base data.');
    } finally {
      setLoading(false);
    }
  };

  const sourcesList = stats?.sources ? Object.keys(stats.sources) : [];

  const filteredDocs = documents.filter((doc) => {
    const matchesSearch = !searchTerm ||
      (doc.text && doc.text.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (doc.metadata && JSON.stringify(doc.metadata).toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesSource = selectedSource === 'ALL' || 
      (doc.metadata && doc.metadata.source === selectedSource);
    return matchesSearch && matchesSource;
  });

  return (
    <div className="flex-1 max-w-[850px] mx-auto px-4 py-8 w-full">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6 pb-4 border-b border-[#E5E5E5]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#1A1A1A] bg-[#FAFAFA] px-2 py-0.5 rounded border border-[#E5E5E5]">
              FAISS Index • bge-base-en-v1.5
            </span>
          </div>
          <h2 className="font-serif text-xl font-bold text-[#1A1A1A]">Statutory Knowledge Base</h2>
          <p className="text-xs text-[#737373] mt-0.5">
            Browse active legal provisions and constitutional articles indexed for RAG grounding.
          </p>
        </div>

        <button
          onClick={fetchKBData}
          disabled={loading}
          className="px-3.5 py-1.5 bg-[#FFFFFF] hover:bg-[#FAFAFA] border border-[#E5E5E5] rounded-lg text-xs font-medium text-[#1A1A1A] flex items-center gap-1.5 transition-all disabled:opacity-50"
        >
          <span className={`material-symbols-outlined text-sm ${loading ? 'animate-spin' : ''}`}>sync</span>
          Refresh
        </button>
      </div>

      {errorMsg && (
        <div className="mb-4 p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 flex items-center gap-2 text-xs">
          <span className="material-symbols-outlined text-rose-600 text-sm">error</span>
          <span>{errorMsg}</span>
        </div>
      )}

      {loading ? (
        <div className="glass-panel rounded-xl p-12 text-center my-8 flex flex-col items-center justify-center">
          <span className="material-symbols-outlined text-3xl text-[#111111] animate-spin mb-3">sync</span>
          <h4 className="font-serif text-base text-[#1A1A1A] font-bold">Querying FAISS Index...</h4>
          <p className="text-xs text-[#737373] mt-0.5">Connecting to vector representations.</p>
        </div>
      ) : (
        <div className="space-y-6">
          
          {/* Stats Overview Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="glass-panel rounded-xl p-4 border-l-3 border-[#111111]">
              <div className="text-[11px] font-mono text-[#737373] uppercase mb-1">Total Provisions</div>
              <div className="font-serif text-2xl font-bold text-[#1A1A1A]">{stats?.total_documents || documents.length}</div>
              <div className="text-[10px] text-[#737373] mt-0.5 font-mono">Active in RAM Store</div>
            </div>

            <div className="glass-panel rounded-xl p-4 border-l-3 border-[#737373]">
              <div className="text-[11px] font-mono text-[#737373] uppercase mb-1">Embedding Engine</div>
              <div className="font-serif text-base font-bold text-[#1A1A1A] truncate">bge-base-en-v1.5</div>
              <div className="text-[10px] text-[#737373] mt-0.5 font-mono">Cosine Similarity</div>
            </div>

            <div className="glass-panel rounded-xl p-4 border-l-3 border-[#E5E5E5]">
              <div className="text-[11px] font-mono text-[#737373] uppercase mb-1">Sources</div>
              <div className="flex flex-wrap gap-1 mt-1.5">
                {sourcesList.length > 0 ? (
                  sourcesList.map((src, i) => (
                    <span key={i} className="px-1.5 py-0.5 rounded bg-[#FAFAFA] text-[#1A1A1A] border border-[#E5E5E5] text-[10px] font-mono font-medium">
                      {src} ({stats.sources[src]})
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-[#737373]">Indian Contract Act (1872)</span>
                )}
              </div>
            </div>
          </div>

          {/* Search & Source Filter */}
          <div className="flex flex-col sm:flex-row gap-3 justify-between items-stretch sm:items-center">
            <div className="relative flex-1">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#737373]">search</span>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search statutory text or section numbers..."
                className="w-full bg-[#FFFFFF] border border-[#E5E5E5] rounded-lg pl-9 pr-3 py-2 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#111111]"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
              <button
                onClick={() => setSelectedSource('ALL')}
                className={`px-3 py-1.5 rounded-md text-xs font-mono transition-all shrink-0 border ${
                  selectedSource === 'ALL'
                    ? 'bg-[#111111] text-[#FFFFFF] font-medium border-[#111111]'
                    : 'bg-[#FAFAFA] text-[#737373] border-[#E5E5E5] hover:border-[#737373]'
                }`}
              >
                ALL ({documents.length})
              </button>
              {sourcesList.map((src) => (
                <button
                  key={src}
                  onClick={() => setSelectedSource(src)}
                  className={`px-3 py-1.5 rounded-md text-xs font-mono transition-all shrink-0 border ${
                    selectedSource === src
                      ? 'bg-[#111111] text-[#FFFFFF] font-medium border-[#111111]'
                      : 'bg-[#FAFAFA] text-[#737373] border-[#E5E5E5] hover:border-[#737373]'
                  }`}
                >
                  {src} ({stats?.sources?.[src] || 0})
                </button>
              ))}
            </div>
          </div>

          {/* Document Cards List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredDocs.length > 0 ? (
              filteredDocs.map((doc, idx) => (
                <div key={idx} className="glass-panel rounded-xl p-4 hover:border-[#111111] transition-all flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start gap-2 mb-2">
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#FAFAFA] text-[#1A1A1A] border border-[#E5E5E5] font-medium">
                        {doc.metadata?.source || 'Provision'}
                      </span>
                      {doc.metadata?.section && (
                        <span className="font-mono text-[11px] text-[#737373]">
                          Section: {doc.metadata.section}
                        </span>
                      )}
                    </div>

                    <p className="font-serif text-xs sm:text-sm text-[#1A1A1A] leading-relaxed mb-3 line-clamp-5">
                      "{doc.text}"
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#E5E5E5] flex items-center justify-between text-[10px] font-mono text-[#737373]">
                    <span>Index ID: #{idx + 1}</span>
                    <span>Type: {doc.metadata?.type || 'Statute'}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full py-12 text-center text-xs text-[#737373]">
                No statutory provisions match your criteria.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
