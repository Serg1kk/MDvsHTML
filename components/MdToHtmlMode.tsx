import React, { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Maximize2, Minimize2, Copy, Download, FileText, FileCode, Check } from 'lucide-react';
import { ExportFormat } from '../types';
import { copyRichTextToClipboard, downloadContent } from '../utils/clipboardUtils';

const MdToHtmlMode: React.FC = () => {
  const [markdown, setMarkdown] = useState<string>('# Hello World\n\n- Write markdown here.\n- See the **magic** happen on the right.\n\n### Features\n1. Fullscreen reading\n2. Copy formatted text for Google Docs\n3. Export options');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  // Sync scroll (simple version)
  const handleScroll = (e: React.UIEvent<HTMLTextAreaElement>) => {
    if (previewRef.current) {
      const textarea = e.currentTarget;
      const scrollPercentage = textarea.scrollTop / (textarea.scrollHeight - textarea.clientHeight);
      previewRef.current.scrollTop = scrollPercentage * (previewRef.current.scrollHeight - previewRef.current.clientHeight);
    }
  };

  const handleCopy = async () => {
    if (!previewRef.current) return;
    const success = await copyRichTextToClipboard('print-area'); // Target the inner ID
    if (success) {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  const handleDownload = (format: ExportFormat) => {
    if (!previewRef.current) return;
    // For HTML/Doc, we need the innerHTML. For PDF, we just trigger print.
    downloadContent(previewRef.current.innerHTML, format, 'print-area');
  };

  return (
    <div className="flex flex-col lg:flex-row h-full gap-4 relative">
      {/* Editor Section */}
      <div className={`flex flex-col flex-1 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden transition-all duration-300 ${isFullscreen ? 'hidden' : 'flex'}`}>
        <div className="bg-slate-50 border-b border-slate-200 px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-600">
            <FileCode size={18} />
            <span className="font-medium text-sm">Markdown Input</span>
          </div>
        </div>
        <textarea
          className="flex-1 w-full p-4 resize-none focus:outline-none font-mono text-sm leading-relaxed text-slate-800"
          value={markdown}
          onChange={(e) => setMarkdown(e.target.value)}
          onScroll={handleScroll}
          placeholder="Type your markdown here..."
        />
      </div>

      {/* Preview Section */}
      <div 
        className={`flex flex-col flex-1 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden transition-all duration-300
          ${isFullscreen ? 'fixed inset-0 z-50 rounded-none m-0' : ''}`}
      >
        <div className="bg-slate-50 border-b border-slate-200 px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-600">
            <FileText size={18} />
            <span className="font-medium text-sm">Preview (HTML)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center bg-white border border-slate-200 rounded-lg p-0.5 mr-2">
              <button 
                onClick={() => handleDownload(ExportFormat.HTML)}
                className="p-1.5 hover:bg-slate-100 rounded text-xs text-slate-600 font-medium"
                title="Download HTML"
              >
                HTML
              </button>
              <div className="w-px h-4 bg-slate-200 mx-0.5"></div>
              <button 
                onClick={() => handleDownload(ExportFormat.DOC)}
                className="p-1.5 hover:bg-slate-100 rounded text-xs text-slate-600 font-medium"
                title="Download Word Doc"
              >
                DOC
              </button>
              <div className="w-px h-4 bg-slate-200 mx-0.5"></div>
              <button 
                onClick={() => handleDownload(ExportFormat.PDF)}
                className="p-1.5 hover:bg-slate-100 rounded text-xs text-slate-600 font-medium"
                title="Download PDF"
              >
                PDF
              </button>
            </div>

            <button
              onClick={handleCopy}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors
                ${isCopied ? 'bg-green-100 text-green-700' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
            >
              {isCopied ? <Check size={16} /> : <Copy size={16} />}
              {isCopied ? 'Copied!' : 'Copy Formatted'}
            </button>
            
            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors"
              title={isFullscreen ? "Exit Fullscreen" : "Fullscreen Reading"}
            >
              {isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
            </button>
          </div>
        </div>
        
        {/* The Preview Content */}
        <div 
          ref={previewRef}
          className="flex-1 overflow-y-auto p-8 bg-white cursor-text"
        >
          <div id="print-area" className="prose prose-slate max-w-none prose-headings:font-semibold prose-a:text-blue-600">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {markdown}
            </ReactMarkdown>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MdToHtmlMode;
