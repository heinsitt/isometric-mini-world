import React, { useState } from 'react';
import { X, Code2, Copy, Check, ExternalLink, Sparkles, Monitor, Smartphone } from 'lucide-react';
import { sound } from '../audio/soundEngine';

interface EmbedModalProps {
  onClose: () => void;
}

export const EmbedModal: React.FC<EmbedModalProps> = ({ onClose }) => {
  const [tab, setTab] = useState<'iframe' | 'react' | 'direct'>('iframe');
  const [copied, setCopied] = useState(false);

  const currentUrl = window.location.href;

  const iframeSnippet = `<!-- 3D Isometric Mini-World Portfolio Embed -->
<div style="position: relative; width: 100%; height: 600px; border-radius: 20px; overflow: hidden; box-shadow: 0 20px 40px rgba(0,0,0,0.4);">
  <iframe 
    src="${currentUrl}" 
    width="100%" 
    height="100%" 
    frameborder="0" 
    allow="camera; microphone; accelerometer; gyroscope"
    loading="lazy"
  ></iframe>
</div>`;

  const reactSnippet = `import React from 'react';

export function IsometricPortfolioWorld() {
  return (
    <div className="w-full h-[650px] rounded-3xl overflow-hidden shadow-2xl border border-slate-800">
      <iframe
        src="${currentUrl}"
        className="w-full h-full border-0"
        title="The Isometric Mini-World 3D Portfolio"
        loading="lazy"
      />
    </div>
  );
}`;

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    sound.playClick(900, 0.05);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div 
        className="relative w-full max-w-2xl bg-slate-900/95 border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 pb-4 border-b border-slate-800 flex items-center justify-between bg-gradient-to-r from-sky-950/40 via-slate-900 to-indigo-950/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-sky-500/20">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-wide">Add to Your Portfolio Website</h3>
              <p className="text-xs text-slate-400">Embed this interactive 3D Isometric Mini-World anywhere</p>
            </div>
          </div>

          <button
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="p-6 space-y-4">
          <div className="flex items-center gap-2 p-1 bg-slate-950/60 rounded-2xl border border-slate-800">
            <button
              onClick={() => {
                sound.playClick();
                setTab('iframe');
              }}
              className={`flex-1 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                tab === 'iframe' ? 'bg-slate-800 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Monitor className="w-4 h-4" />
              <span>HTML / Iframe</span>
            </button>

            <button
              onClick={() => {
                sound.playClick();
                setTab('react');
              }}
              className={`flex-1 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                tab === 'react' ? 'bg-slate-800 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Sparkles className="w-4 h-4 text-sky-400" />
              <span>React / Next.js Component</span>
            </button>

            <button
              onClick={() => {
                sound.playClick();
                setTab('direct');
              }}
              className={`flex-1 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                tab === 'direct' ? 'bg-slate-800 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <ExternalLink className="w-4 h-4 text-emerald-400" />
              <span>Direct Link</span>
            </button>
          </div>

          {/* Code Block Container */}
          <div className="relative rounded-2xl bg-slate-950 border border-slate-800 p-4 font-mono text-xs text-slate-300 overflow-x-auto max-h-60">
            <button
              onClick={() => handleCopy(tab === 'iframe' ? iframeSnippet : tab === 'react' ? reactSnippet : currentUrl)}
              className="absolute top-3 right-3 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-sans font-semibold flex items-center gap-1.5 shadow-md border border-slate-700 transition-all cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy Snippet'}</span>
            </button>

            <pre className="pr-20">
              {tab === 'iframe' ? iframeSnippet : tab === 'react' ? reactSnippet : currentUrl}
            </pre>
          </div>

          {/* Quick Integration Guide */}
          <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-800 space-y-2 text-xs text-slate-300">
            <div className="font-bold text-white flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-sky-400" />
              <span>Integration Best Practices</span>
            </div>
            <ul className="list-disc list-inside space-y-1 text-slate-400 text-[11px]">
              <li>Paste directly inside your portfolio hero section or showcase section</li>
              <li>Responsive on mobile phones and widescreen desktops</li>
              <li>Interactive Three.js engine with zero installation required on your host</li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/90 flex justify-end">
          <button
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs transition-all cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
