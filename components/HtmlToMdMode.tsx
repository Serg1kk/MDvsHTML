import React, { useState, useRef } from 'react';
import { Maximize2, Minimize2, ArrowRightLeft, Copy, Check, Download, Loader2 } from 'lucide-react';
import { convertHtmlToMarkdown } from '../services/geminiService';
import { copyTextToClipboard, downloadContent } from '../utils/clipboardUtils';
import { ExportFormat } from '../types';

const HtmlToMdMode: React.FC = () => {
  const [isConverting, setIsConverting] = useState(false);
  const [markdownOutput, setMarkdownOutput] = useState('');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const editorRef = useRef<HTMLDivElement>(null);

  const handleConvert = async () => {
    if (!editorRef.current) return;
    
    const html = editorRef.current.innerHTML;
    if (!html.trim()) return;

    setIsConverting(true);
    try {
      const md = await convertHtmlToMarkdown(html);
      setMarkdownOutput(md);
    } catch (error) {
      alert("Failed to convert content. Please try again.");
    } finally {
      setIsConverting(false);
    }
  };

  const handleCopy = async () => {
    const success = await copyTextToClipboard(markdownOutput);
    if (success) {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    downloadContent(markdownOutput, ExportFormat.MD);
  };

  return (
    <div className="flex flex-col lg:flex-row h-full gap-4 relative">
      {/* Rich Text Input Section */}
      <div className={`flex flex-col flex-1 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden transition-all duration-300 ${isFullscreen ? 'hidden' : 'flex'}`}>
        <div className="bg-slate-50 border-b border-slate-200 px-4 py-2 flex items-center justify-between">
          <span className="font-medium text-sm text-slate-600">Rich Text Input (Paste from Docs/Web)</span>
        </div>
        
        <div className="flex-1 relative overflow-hidden">
          <div 
            ref={editorRef}
            contentEditable
            className="w-full h-full p-6 overflow-y-auto focus:outline-none prose prose-slate max-w-none empty:before:content-[attr(data-placeholder)] empty:before:text-slate-400"
            data-placeholder="Paste your formatted text, tables, or images here..."
          />
        </div>
        
        <div className="p-3 border-t border-slate-200 bg-slate-50 flex justify-end">
          <button
            onClick={handleConvert}
            disabled={isConverting}
            className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50 transition-colors shadow-sm"
          >
            {isConverting ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Converting...
              </>
            ) : (
              <>
                Convert to Markdown
                <ArrowRightLeft size={18} />
              </>
            )}
          </button>
        </div>
      </div>

      {/* Markdown Output Section */}
      <div className={`flex flex-col flex-1 bg-slate-900 rounded-xl shadow-sm border border-slate-800 overflow-hidden transition-all duration-300 ${isFullscreen ? 'fixed inset-0 z-50 rounded-none m-0' : ''}`}>
        <div className="bg-slate-800 border-b border-slate-700 px-4 py-2 flex items-center justify-between">
          <span className="font-medium text-sm text-slate-300">Markdown Output</span>
          <div className="flex items-center gap-2">
            <button
              onClick={handleDownload}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
              title="Download Markdown"
            >
              <Download size={18} />
            </button>
            <button
              onClick={handleCopy}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
              title="Copy to Clipboard"
            >
              {isCopied ? <Check size={18} className="text-green-400" /> : <Copy size={18} />}
            </button>
            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
              title={isFullscreen ? "Exit Fullscreen" : "Fullscreen View"}
            >
              {isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
            </button>
          </div>
        </div>
        
        <textarea
          readOnly
          value={markdownOutput}
          className="flex-1 w-full p-4 bg-slate-900 text-slate-300 font-mono text-sm resize-none focus:outline-none leading-relaxed"
          placeholder="Markdown output will appear here..."
        />
      </div>
    </div>
  );
};

export default HtmlToMdMode;
