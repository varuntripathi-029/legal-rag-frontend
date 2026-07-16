import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import ChamberDashboard from './components/ChamberDashboard';
import KnowledgeBaseView from './components/KnowledgeBaseView';
import CrossExaminationChat from './components/CrossExaminationChat';
import SettingsModal from './components/SettingsModal';

export default function App() {
  const [activeTab, setActiveTab] = useState('landing'); // 'landing' | 'chamber' | 'knowledge'
  const [apiUrl, setApiUrl] = useState(() => {
    return localStorage.getItem('legal_rag_api_url') || 'http://localhost:8000';
  });
  
  const [backendStatus, setBackendStatus] = useState({
    online: false,
    loading: true,
    details: null
  });

  const [sessionData, setSessionData] = useState(null); // { sessionId, filename, totalClauses }
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [initialChatQuestion, setInitialChatQuestion] = useState(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Save URL to localStorage and ping on change
  useEffect(() => {
    localStorage.setItem('legal_rag_api_url', apiUrl);
    pingBackendStatus();
  }, [apiUrl]);

  const pingBackendStatus = async () => {
    setBackendStatus((prev) => ({ ...prev, loading: true }));
    try {
      const res = await fetch(`${apiUrl}/api/status`, {
        method: 'GET',
        headers: { 'Accept': 'application/json' },
      });
      if (!res.ok) throw new Error('Status not ok');
      const data = await res.json();
      setBackendStatus({
        online: true,
        loading: false,
        details: data
      });
    } catch (err) {
      // If /api/status fails, try root healthcheck /
      try {
        const rootRes = await fetch(`${apiUrl}/`, { method: 'GET' });
        if (rootRes.ok) {
          setBackendStatus({
            online: true,
            loading: false,
            details: { embedding_model: 'BAAI/bge-base-en-v1.5', llm_model: 'Groq Llama-3.3-70B', kb_documents_loaded: 'Active' }
          });
          return;
        }
      } catch (e) {
        // Both failed
      }
      setBackendStatus({
        online: false,
        loading: false,
        details: null
      });
    }
  };

  const handleOpenChatWithQuestion = (question) => {
    setInitialChatQuestion(question);
    setIsChatOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#1A1A1A] flex flex-col font-sans selection:bg-[#111111] selection:text-[#FFFFFF]">
      {/* Navigation Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        apiUrl={apiUrl}
        setApiUrl={setApiUrl}
        backendStatus={backendStatus}
        refreshStatus={pingBackendStatus}
        openSettings={() => setIsSettingsOpen(true)}
        openChat={() => {
          setInitialChatQuestion(null);
          setIsChatOpen(true);
        }}
        hasActiveSession={!!sessionData}
      />

      {/* Main View Router */}
      <main className="flex-1 flex flex-col relative">
        {activeTab === 'landing' && (
          <LandingPage
            onStartAnalysis={() => setActiveTab('chamber')}
            onViewKB={() => setActiveTab('knowledge')}
          />
        )}

        {activeTab === 'chamber' && (
          <ChamberDashboard
            apiUrl={apiUrl}
            sessionData={sessionData}
            setSessionData={setSessionData}
            onOpenChatWithQuestion={handleOpenChatWithQuestion}
          />
        )}

        {activeTab === 'knowledge' && (
          <KnowledgeBaseView apiUrl={apiUrl} />
        )}
      </main>

      {/* Cross-Examination Chat Drawer */}
      <CrossExaminationChat
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        apiUrl={apiUrl}
        sessionData={sessionData}
        initialQuestion={initialChatQuestion}
      />

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        apiUrl={apiUrl}
        setApiUrl={setApiUrl}
      />
    </div>
  );
}