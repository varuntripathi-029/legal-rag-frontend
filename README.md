# Your Lordship Chamber – Legal Contract RAG & OCR Portal

A high-contrast, monochrome AI-powered legal contract evaluation suite. Built to instantly parse, OCR-verify, and cross-examine complex employment agreements against Indian statutory and constitutional law.

## 🛠️ Tech Stack

### Frontend (Vercel Deployment)
- **Framework**: React 19 + Vite (High-speed single-page application)
- **Styling**: Tailwind CSS (Useportal high-contrast `#FAFAFA`/`#FFFFFF`/`#111111` monochrome design system)
- **Streaming**: Server-Sent Events (SSE) for real-time clause token generation

### Backend & AI Engine (HuggingFace Space / Cloud API)
- **API Engine**: FastAPI (Python 3.10+) with global CORS enabled
- **Inference LPU**: Groq API powered by **Llama-3.3-70B-Versatile**
- **Vector Retrieval**: BAAI `bge-base-en-v1.5` embeddings via FAISS vector store
- **Multi-Format OCR**: Native ingestion for `.pdf`, `.jpg`, `.png`, and `.txt` documents

## 🚀 How to Use the Website

1. **Enter the Chamber**: From the home page, click **Enter The Chamber** to open the Analysis Suite.
2. **Upload or Select a Brief**:
   - Drag and drop any contract (`.pdf`, `.jpg`, `.png`, `.txt`) into the dropzone.
   - Or click **Sample Briefs** to test pre-loaded agreements with high-risk indemnity clauses.
3. **Verify OCR & Analyze**:
   - For images or scanned PDFs, review and edit extracted text under **OCR Review**.
   - Click **Run Analysis** to stream instant clause-by-clause statutory evaluations.
4. **Inspect Statutory Verdicts**:
   - Filter clauses by **HIGH**, **MEDIUM**, or **SAFE** risk tiers.
   - Review exact statutory citations (Indian Contract Act 1872 & Constitution of India) alongside actionable renegotiation advice.
5. **Interactive Cross-Examination**:
   - Click **Examine** on any clause or open the **Cross-Examine** witness box to chat with the AI grounded directly in your contract's text and legal precedents.

---
*Ready for 1-click deployment on Vercel (`rag-fe` directory).*
