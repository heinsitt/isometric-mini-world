import React, { useState } from 'react';
import { POIData, ProjectItem } from '../types';
import { 
  X, ExternalLink, Github, Mail, Copy, Check, 
  Sparkles, Code, Terminal, Award, CheckCircle2, 
  Layers, MapPin, Send
} from 'lucide-react';
import { sound } from '../audio/soundEngine';

interface POIModalProps {
  poi: POIData;
  onClose: () => void;
}

export const POIModal: React.FC<POIModalProps> = ({ poi, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    poi.content.projects ? poi.content.projects[0] : null
  );

  const handleCopyEmail = (email: string) => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    sound.playClick(900, 0.05);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fade-in">
      <div 
        className="relative w-full max-w-2xl max-h-[85vh] bg-slate-900/95 border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* MODAL HEADER */}
        <div className="relative p-6 pb-4 border-b border-slate-800 flex items-start justify-between bg-gradient-to-b from-slate-800/40 to-transparent">
          <div className="flex items-center gap-3.5">
            <div 
              className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg"
              style={{ backgroundColor: `${poi.accentColor}20`, border: `1px solid ${poi.accentColor}50` }}
            >
              <Sparkles className="w-6 h-6" style={{ color: poi.accentColor }} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span 
                  className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full"
                  style={{ backgroundColor: `${poi.accentColor}25`, color: poi.accentColor }}
                >
                  {poi.badge}
                </span>
                <span className="text-xs text-slate-400 font-mono">ID: {poi.buildingName}</span>
              </div>
              <h2 className="text-xl font-bold text-white mt-1 tracking-tight">{poi.title}</h2>
              <p className="text-xs text-slate-400 font-medium">{poi.tagline}</p>
            </div>
          </div>

          <button
            id="btn-close-poi"
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* MODAL BODY (Scrollable) */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-sm text-slate-300">
          {/* Main Description */}
          <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-800 leading-relaxed text-slate-200">
            {poi.content.description}
          </div>

          {/* Key Stats Grid */}
          {poi.content.stats && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {poi.content.stats.map((st, i) => (
                <div key={i} className="p-3 rounded-2xl bg-slate-800/60 border border-slate-700/50 text-center">
                  <div className="text-lg font-bold text-white font-mono">{st.value}</div>
                  <div className="text-[11px] text-slate-400 uppercase tracking-wider mt-0.5">{st.label}</div>
                </div>
              ))}
            </div>
          )}

          {/* Details Bullet Points */}
          {poi.content.details && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
                <span>Highlights & Focus Areas</span>
              </h3>
              <div className="space-y-2">
                {poi.content.details.map((d, i) => (
                  <div key={i} className="p-3 rounded-xl bg-slate-800/30 border border-slate-800/80 text-xs text-slate-300">
                    {d}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Skills Matrix */}
          {poi.content.skills && (
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Code className="w-3.5 h-3.5 text-pink-400" />
                <span>Mastery & Proficiencies</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {poi.content.skills.map((sk, i) => (
                  <div key={i} className="p-3 rounded-xl bg-slate-800/50 border border-slate-750 space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-200">{sk.name}</span>
                      <span className="text-sky-400 font-mono">{sk.level}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-700/60 rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 transition-all duration-1000"
                        style={{ width: `${sk.level}%` }}
                      />
                    </div>
                    <div className="text-[10px] text-slate-400 font-medium">{sk.category}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects District Showcase */}
          {poi.content.projects && (
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-purple-400" />
                <span>Featured Project Case Studies</span>
              </h3>

              {/* Project Selection Pills */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {poi.content.projects.map((proj) => (
                  <button
                    key={proj.id}
                    onClick={() => {
                      sound.playClick();
                      setSelectedProject(proj);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                      selectedProject?.id === proj.id
                        ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30'
                        : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {proj.title.split('—')[0]}
                  </button>
                ))}
              </div>

              {/* Selected Project Card */}
              {selectedProject && (
                <div className="p-5 rounded-2xl bg-slate-800/60 border border-slate-700/70 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                        {selectedProject.category}
                      </span>
                      <h4 className="text-base font-bold text-white mt-1.5">{selectedProject.title}</h4>
                      <p className="text-xs text-purple-300/80 font-mono mt-0.5">Impact: {selectedProject.metrics}</p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {selectedProject.description}
                  </p>

                  {/* Feature Bullets */}
                  <div className="space-y-1.5 pt-1">
                    {selectedProject.features.map((f, i) => (
                      <div key={i} className="text-[11px] text-slate-300 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {selectedProject.tags.map((t, i) => (
                      <span key={i} className="px-2 py-0.5 rounded-lg bg-slate-900/80 border border-slate-700/60 text-[10px] font-mono text-slate-300">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Timeline / Experience */}
          {poi.content.timeline && (
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                <span>Experience Log</span>
              </h3>
              <div className="space-y-3">
                {poi.content.timeline.map((item, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-slate-800/40 border border-slate-800 space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-white">{item.role}</span>
                      <span className="text-[11px] font-mono text-cyan-400">{item.year}</span>
                    </div>
                    <div className="text-xs text-slate-400 font-medium">{item.company}</div>
                    <p className="text-xs text-slate-300">{item.description}</p>
                    <div className="flex flex-wrap gap-1 pt-1">
                      {item.technologies.map((t, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded-md bg-slate-900 text-[10px] font-mono text-slate-400">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Contact / Relay Hub */}
          {poi.content.contactInfo && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-slate-800/60 border border-emerald-500/30 flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-400 font-medium">Direct Email Contact</div>
                  <div className="text-sm font-bold text-white font-mono mt-0.5">{poi.content.contactInfo.email}</div>
                </div>
                <button
                  id="btn-copy-email"
                  onClick={() => handleCopyEmail(poi.content.contactInfo!.email)}
                  className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>

              {/* Social Channels */}
              <div className="grid grid-cols-2 gap-2">
                {poi.content.contactInfo.socials.map((soc, i) => (
                  <a
                    key={i}
                    href={soc.url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-xl bg-slate-800/40 hover:bg-slate-800 border border-slate-700/60 flex items-center justify-between text-xs text-slate-200 transition-all"
                  >
                    <div>
                      <div className="font-semibold">{soc.name}</div>
                      <div className="text-[11px] text-slate-400">{soc.handle}</div>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* MODAL FOOTER */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/90 flex items-center justify-between text-xs text-slate-400">
          <span>Click anywhere outside or press ESC to return</span>
          <button
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="px-4 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold transition-all cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
