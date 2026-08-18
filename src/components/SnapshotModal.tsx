import React, { useState } from 'react';
import { X, Download, Sparkles, Sliders, Check } from 'lucide-react';
import { sound } from '../audio/soundEngine';

interface SnapshotModalProps {
  imageSrc: string;
  onClose: () => void;
}

type PhotoFilter = 'normal' | 'clay' | 'cyber' | 'vintage' | 'noir';

export const SnapshotModal: React.FC<SnapshotModalProps> = ({ imageSrc, onClose }) => {
  const [filter, setFilter] = useState<PhotoFilter>('normal');
  const [downloaded, setDownloaded] = useState(false);

  const getFilterStyle = () => {
    switch (filter) {
      case 'clay':
        return 'contrast(125%) saturate(85%) brightness(105%)';
      case 'cyber':
        return 'contrast(140%) saturate(180%) hue-rotate(15deg)';
      case 'vintage':
        return 'sepia(40%) contrast(110%) brightness(95%)';
      case 'noir':
        return 'grayscale(100%) contrast(150%) brightness(90%)';
      case 'normal':
      default:
        return 'none';
    }
  };

  const handleDownload = () => {
    sound.playClick();
    const link = document.createElement('a');
    link.download = `isometric-mini-world-${filter}-${Date.now()}.png`;
    link.href = imageSrc;
    link.click();
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div 
        className="relative w-full max-w-xl bg-slate-900/95 border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-wide">Diorama Snapshot Mode</h3>
              <p className="text-xs text-slate-400">High-res 3D isometric render capture</p>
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

        {/* Snapshot Image Preview with Filter */}
        <div className="p-6 flex flex-col items-center bg-slate-950/50">
          <div className="relative rounded-2xl overflow-hidden border border-slate-800 shadow-2xl max-h-[50vh] flex items-center justify-center">
            <img 
              src={imageSrc} 
              alt="Isometric Diorama Snapshot" 
              className="w-full h-auto object-contain transition-all duration-300"
              style={{ filter: getFilterStyle() }}
            />
          </div>
        </div>

        {/* Filters and Actions */}
        <div className="p-5 border-t border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5" />
              <span>Artistic Filter</span>
            </span>

            <div className="flex items-center gap-1.5">
              {(['normal', 'clay', 'cyber', 'vintage', 'noir'] as PhotoFilter[]).map((f) => (
                <button
                  key={f}
                  onClick={() => {
                    sound.playClick(650, 0.03);
                    setFilter(f);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium uppercase tracking-wider transition-all cursor-pointer ${
                    filter === f
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleDownload}
              className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-sky-500/25 transition-all cursor-pointer"
            >
              {downloaded ? <Check className="w-4 h-4" /> : <Download className="w-4 h-4" />}
              <span>{downloaded ? 'Snapshot Saved!' : 'Download High-Res PNG'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
