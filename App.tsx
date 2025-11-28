import React, { useState } from 'react';
import { FileEdit, FileCode2 } from 'lucide-react';
import MdToHtmlMode from './components/MdToHtmlMode';
import HtmlToMdMode from './components/HtmlToMdMode';
import { AppMode } from './types';

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>(AppMode.MD_TO_HTML);

  return (
    <div className="h-screen w-full flex flex-col bg-slate-100">
      {/* Header / Nav */}
      <header className="bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between shrink-0 shadow-sm z-10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-md shadow-blue-200">
            M
          </div>
          <h1 className="font-bold text-slate-800 text-lg tracking-tight">MD vs HTML</h1>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
          <button
            onClick={() => setMode(AppMode.MD_TO_HTML)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              mode === AppMode.MD_TO_HTML
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <FileEdit size={16} />
            MD to HTML
          </button>
          <button
            onClick={() => setMode(AppMode.HTML_TO_MD)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              mode === AppMode.HTML_TO_MD
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <FileCode2 size={16} />
            HTML to MD
          </button>
        </div>

        <div className="text-xs text-slate-400 font-medium">
          v1.0.0
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 p-4 overflow-hidden relative">
        <div className="h-full max-w-7xl mx-auto">
          {mode === AppMode.MD_TO_HTML ? <MdToHtmlMode /> : <HtmlToMdMode />}
        </div>
      </main>
    </div>
  );
};

export default App;
