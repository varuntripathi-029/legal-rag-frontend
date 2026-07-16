import React, { useState, useRef, useEffect } from 'react';

export default function CrossExaminationChat({
  isOpen,
  onClose,
  apiUrl,
  sessionData,
  initialQuestion
}) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Welcome to Cross-Examination. I am your AI Assistant, grounded in the Indian Contract Act (1872) and Constitution of India. Ask any question regarding statutory validity or specific clause terms."
    }
  ]);
  const [inputMsg, setInputMsg] = useState('');
  const [streaming, setStreaming] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (initialQuestion && isOpen) {
      handleSend(initialQuestion);
    }
  }, [initialQuestion, isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, streaming]);

  if (!isOpen) return null;

  const handleSend = async (questionText = null) => {
    const query = questionText || inputMsg;
    if (!query.trim() || streaming) return;

    if (!questionText) setInputMsg('');
    
    setMessages((prev) => [...prev, { role: 'user', content: query }]);
    setStreaming(true);
    setMessages((prev) => [...prev, { role: 'assistant', content: '' }]);

    try {
      const response = await fetch(`${apiUrl}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          session_id: sessionData?.sessionId || 'default_session',
          message: query
        })
      });

      if (!response.ok) {
        throw new Error(`Server returned status ${response.status}`);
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
              if (eventData.type === 'chunk' && eventData.text) {
                setMessages((prev) => {
                  const copy = [...prev];
                  const lastIdx = copy.length - 1;
                  copy[lastIdx] = {
                    ...copy[lastIdx],
                    content: copy[lastIdx].content + eventData.text
                  };
                  return copy;
                });
              } else if (eventData.type === 'error') {
                setMessages((prev) => {
                  const copy = [...prev];
                  const lastIdx = copy.length - 1;
                  copy[lastIdx] = {
                    ...copy[lastIdx],
                    content: copy[lastIdx].content + `\n\n[Error: ${eventData.text}]`
                  };
                  return copy;
                });
              }
            } catch (e) {
              console.warn('Chat SSE parsing error:', e);
            }
          }
        }
      }
    } catch (err) {
      setMessages((prev) => {
        const copy = [...prev];
        const lastIdx = copy.length - 1;
        copy[lastIdx] = {
          ...copy[lastIdx],
          content: copy[lastIdx].content + `\n\n[Connection Error: ${err.message}]`
        };
        return copy;
      });
    } finally {
      setStreaming(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="w-full max-w-xl bg-[#FFFFFF] border-l border-[#E5E5E5] h-full flex flex-col shadow-2xl animate-in slide-in-from-right duration-200">
        
        {/* Header */}
        <div className="px-5 py-3.5 border-b border-[#E5E5E5] flex items-center justify-between bg-[#FAFAFA]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-md bg-[#111111] text-[#FFFFFF] flex items-center justify-center font-bold">
              <span className="material-symbols-outlined text-base">gavel</span>
            </div>
            <div>
              <h3 className="font-serif text-sm font-bold text-[#1A1A1A] flex items-center gap-1.5">
                Cross-Examination
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              </h3>
              <p className="font-mono text-[10px] text-[#737373]">
                {sessionData?.filename || 'Active Brief'} • Statutory Grounding
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-md bg-white hover:bg-[#E5E5E5]/60 text-[#737373] hover:text-[#1A1A1A] transition-colors border border-[#E5E5E5]"
          >
            <span className="material-symbols-outlined text-base">close</span>
          </button>
        </div>

        {/* Message Stream */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-[#FFFFFF]">
          {messages.map((msg, idx) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={idx}
                className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
              >
                <div className={`w-7 h-7 rounded-md flex items-center justify-center shrink-0 font-medium text-[11px] ${
                  isUser
                    ? 'bg-[#111111] text-[#FFFFFF]'
                    : 'bg-[#FAFAFA] border border-[#E5E5E5] text-[#1A1A1A]'
                }`}>
                  {isUser ? 'YOU' : 'AI'}
                </div>

                <div className={`p-3.5 rounded-xl max-w-[82%] text-xs sm:text-sm leading-relaxed ${
                  isUser
                    ? 'bg-[#111111] text-[#FFFFFF] rounded-tr-none'
                    : 'bg-[#FAFAFA] text-[#1A1A1A] border border-[#E5E5E5] rounded-tl-none shadow-xs font-serif'
                }`}>
                  {msg.content ? (
                    <p className="whitespace-pre-line">{msg.content}</p>
                  ) : (
                    <div className="flex items-center gap-2 text-xs font-mono text-[#737373] py-0.5">
                      <span className="material-symbols-outlined animate-spin text-sm">sync</span>
                      Consulting statutory provisions...
                    </div>
                  )}
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestions */}
        <div className="px-5 py-2 bg-[#FAFAFA] border-t border-[#E5E5E5] flex gap-1.5 overflow-x-auto text-[11px] font-mono text-[#737373]">
          <span className="shrink-0 py-1 font-medium text-[#1A1A1A]">Prompts:</span>
          <button
            onClick={() => handleSend("Is the non-compete duration legally valid under Section 27?")}
            className="px-2 py-1 rounded bg-white hover:bg-[#E5E5E5]/60 border border-[#E5E5E5] shrink-0 transition-colors truncate"
          >
            • Non-compete validity?
          </button>
          <button
            onClick={() => handleSend("Can the employer terminate employment without notice during probation?")}
            className="px-2 py-1 rounded bg-white hover:bg-[#E5E5E5]/60 border border-[#E5E5E5] shrink-0 transition-colors truncate"
          >
            • Termination notice?
          </button>
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-3.5 bg-[#FFFFFF] border-t border-[#E5E5E5] flex gap-2"
        >
          <input
            type="text"
            value={inputMsg}
            onChange={(e) => setInputMsg(e.target.value)}
            placeholder="Ask AI about clause enforceability..."
            disabled={streaming}
            className="flex-1 bg-[#FAFAFA] border border-[#E5E5E5] rounded-lg px-3.5 py-2 text-xs text-[#1A1A1A] placeholder:text-[#737373] focus:outline-none focus:border-[#111111]"
          />
          <button
            type="submit"
            disabled={!inputMsg.trim() || streaming}
            className="px-4 py-2 bg-[#111111] text-[#FFFFFF] font-medium rounded-lg text-xs hover:bg-[#262626] transition-all flex items-center gap-1 disabled:opacity-50"
          >
            <span className="material-symbols-outlined text-sm">send</span>
          </button>
        </form>
      </div>
    </div>
  );
}
