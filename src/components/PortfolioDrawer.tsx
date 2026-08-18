import React from 'react';
import { DeveloperProfile, defaultProfile, biomePOIs } from '../data/portfolioData';
import { 
  X, ExternalLink, Github, Linkedin, Twitter, Mail, 
  MapPin, Award, Layers, Cpu, Compass, Sparkles, User, Briefcase
} from 'lucide-react';
import { sound } from '../audio/soundEngine';

interface PortfolioDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onJumpToPOI: (poiId: string) => void;
  currentBiome: string;
}

export const PortfolioDrawer: React.FC<PortfolioDrawerProps> = ({
  isOpen,
  onClose,
  onJumpToPOI,
  currentBiome
}) => {
  if (!isOpen) return null;

  const pois = biomePOIs[currentBiome] || biomePOIs.cyberpunk;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-sm animate-fade-in">
      <div 
        className="w-full max-w-md h-full bg-slate-900/98 border-l border-slate-700/80 shadow-2xl p-6 flex flex-col justify-between overflow-y-auto animate-slide-left text-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with Developer Avatar & Title */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400">Portfolio Index</span>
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

          {/* Profile Card */}
          <div className="p-5 rounded-3xl bg-slate-800/50 border border-slate-700/60 space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-sky-500 to-indigo-600 p-0.5 shadow-lg shadow-sky-500/20">
                <div className="w-full h-full rounded-2xl bg-slate-900 flex items-center justify-center text-2xl">
                  👨‍💻
                </div>
              </div>
              <div>
                <h2 className="text-lg font-bold text-white tracking-tight">{defaultProfile.name}</h2>
                <p className="text-xs text-sky-400 font-semibold">{defaultProfile.role}</p>
                <div className="flex items-center gap-1 text-[11px] text-slate-400 mt-0.5">
                  <MapPin className="w-3 h-3 text-slate-500" />
                  <span>{defaultProfile.location}</span>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              {defaultProfile.bio}
            </p>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-700/50 text-center">
              <div className="p-2 rounded-xl bg-slate-900/60">
                <div className="text-xs font-bold text-white font-mono">{defaultProfile.yearsOfExperience}</div>
                <div className="text-[10px] text-slate-400 uppercase">Exp</div>
              </div>
              <div className="p-2 rounded-xl bg-slate-900/60">
                <div className="text-xs font-bold text-white font-mono">{defaultProfile.completedProjects}</div>
                <div className="text-[10px] text-slate-400 uppercase">Shipped</div>
              </div>
              <div className="p-2 rounded-xl bg-slate-900/60">
                <div className="text-xs font-bold text-emerald-400 font-mono">{defaultProfile.codeCoffeeRatio}</div>
                <div className="text-[10px] text-slate-400 uppercase">Reliability</div>
              </div>
            </div>
          </div>

          {/* Points of Interest Quick Jump */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-sky-400" />
                <span>Explore Mini-World Nodes</span>
              </span>
              <span className="text-[10px] text-slate-500 uppercase font-mono">{currentBiome}</span>
            </div>

            <div className="space-y-2">
              {pois.map((poi) => (
                <button
                  key={poi.id}
                  onClick={() => {
                    sound.playClick();
                    onJumpToPOI(poi.id);
                    onClose();
                  }}
                  className="w-full p-3 rounded-2xl bg-slate-800/40 hover:bg-slate-800 border border-slate-700/60 text-left flex items-center justify-between transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold"
                      style={{ backgroundColor: `${poi.accentColor}20`, color: poi.accentColor }}
                    >
                      ★
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white group-hover:text-sky-300 transition-colors">
                        {poi.title}
                      </div>
                      <div className="text-[11px] text-slate-400">{poi.tagline}</div>
                    </div>
                  </div>
                  <span className="text-xs text-slate-500 group-hover:text-white transition-colors">→</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer & Socials */}
        <div className="pt-6 border-t border-slate-800 space-y-4">
          <div className="flex items-center justify-center gap-3">
            <a
              href={defaultProfile.github}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all"
              title="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={defaultProfile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={defaultProfile.twitter}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all"
              title="Twitter"
            >
              <Twitter className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${defaultProfile.email}`}
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all"
              title="Email Direct"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          <div className="text-center text-[11px] text-slate-500 font-mono">
            Interactive 3D Isometric Engine • Ready to Embed
          </div>
        </div>
      </div>
    </div>
  );
};
