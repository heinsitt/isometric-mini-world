import React, { useState } from 'react';
import { BuilderItem } from '../types';
import { builderPalette } from '../data/portfolioData';
import { 
  X, Plus, Trash2, RotateCw, 
  Sparkles, Check, Download, Layers,
  Home, Trees, Lamp, Sun, Building2, Server
} from 'lucide-react';
import { sound } from '../audio/soundEngine';

interface WorldBuilderPanelProps {
  items: BuilderItem[];
  onAddItem: (item: BuilderItem) => void;
  onRemoveItem: (id: string) => void;
  onClearItems: () => void;
  onClose: () => void;
}

export const WorldBuilderPanel: React.FC<WorldBuilderPanelProps> = ({
  items,
  onAddItem,
  onRemoveItem,
  onClearItems,
  onClose
}) => {
  const [selectedType, setSelectedType] = useState(builderPalette[0].type);
  const [posX, setPosX] = useState(0);
  const [posZ, setPosZ] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [scale, setScale] = useState(1);

  const handlePlace = () => {
    const pal = builderPalette.find(p => p.type === selectedType);
    if (!pal) return;

    const newItem: BuilderItem = {
      id: `build_${Date.now()}`,
      type: selectedType,
      category: pal.category,
      name: pal.name,
      icon: pal.icon,
      color: pal.color,
      x: posX,
      z: posZ,
      rotation: (rotation * Math.PI) / 180,
      scale
    };

    sound.playBuildPlace();
    onAddItem(newItem);
  };

  const exportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(items, null, 2));
    const dl = document.createElement('a');
    dl.setAttribute("href", dataStr);
    dl.setAttribute("download", "isometric-diorama-layout.json");
    dl.click();
    sound.playClick();
  };

  return (
    <div className="absolute left-4 md:left-6 top-20 bottom-24 w-80 md:w-96 z-40 bg-slate-900/95 backdrop-blur-2xl border border-slate-700/80 rounded-3xl shadow-2xl p-5 flex flex-col justify-between overflow-hidden animate-slide-in">
      {/* Panel Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white tracking-wide">Diorama Builder</h3>
            <p className="text-[11px] text-slate-400">Place isometric structures & flora</p>
          </div>
        </div>

        <button
          onClick={() => {
            sound.playClick();
            onClose();
          }}
          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Palette Selector */}
      <div className="space-y-3 my-3 overflow-y-auto flex-1 pr-1 text-xs">
        <div className="font-semibold text-slate-300">Choose Object</div>
        <div className="grid grid-cols-3 gap-2">
          {builderPalette.map(p => (
            <button
              key={p.type}
              onClick={() => {
                sound.playClick(600, 0.03);
                setSelectedType(p.type);
              }}
              className={`p-2.5 rounded-xl border text-center flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                selectedType === p.type
                  ? 'bg-indigo-600/30 border-indigo-500 text-white shadow-md'
                  : 'bg-slate-800/40 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              <div 
                className="w-7 h-7 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: `${p.color}25` }}
              >
                <Sparkles className="w-3.5 h-3.5" style={{ color: p.color }} />
              </div>
              <span className="text-[10px] font-medium truncate w-full">{p.name}</span>
            </button>
          ))}
        </div>

        {/* Coordinates & Transform sliders */}
        <div className="space-y-2 pt-2 border-t border-slate-800">
          <div className="flex justify-between items-center text-slate-300">
            <span>X Position</span>
            <span className="font-mono text-indigo-400">{posX.toFixed(1)}</span>
          </div>
          <input
            type="range"
            min="-4.5"
            max="4.5"
            step="0.5"
            value={posX}
            onChange={(e) => setPosX(parseFloat(e.target.value))}
            className="w-full accent-indigo-500 cursor-pointer"
          />

          <div className="flex justify-between items-center text-slate-300 pt-1">
            <span>Z Position</span>
            <span className="font-mono text-indigo-400">{posZ.toFixed(1)}</span>
          </div>
          <input
            type="range"
            min="-4.5"
            max="4.5"
            step="0.5"
            value={posZ}
            onChange={(e) => setPosZ(parseFloat(e.target.value))}
            className="w-full accent-indigo-500 cursor-pointer"
          />

          <div className="flex justify-between items-center text-slate-300 pt-1">
            <span>Rotation ({rotation}°)</span>
            <button
              onClick={() => setRotation((prev) => (prev + 45) % 360)}
              className="text-[10px] text-indigo-400 hover:text-indigo-300 flex items-center gap-1 cursor-pointer"
            >
              <RotateCw className="w-3 h-3" /> +45°
            </button>
          </div>
        </div>

        {/* Placed Items List */}
        {items.length > 0 && (
          <div className="space-y-1.5 pt-2 border-t border-slate-800">
            <div className="flex justify-between items-center">
              <span className="font-semibold text-slate-300">Placed Items ({items.length})</span>
              <button
                onClick={onClearItems}
                className="text-[10px] text-red-400 hover:text-red-300 cursor-pointer"
              >
                Clear All
              </button>
            </div>
            <div className="max-h-24 overflow-y-auto space-y-1 pr-1">
              {items.map(it => (
                <div key={it.id} className="p-1.5 px-2 rounded-lg bg-slate-800/60 border border-slate-750 flex items-center justify-between text-[11px]">
                  <span className="text-slate-200">{it.name} ({it.x}, {it.z})</span>
                  <button
                    onClick={() => onRemoveItem(it.id)}
                    className="text-slate-400 hover:text-red-400 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="pt-3 border-t border-slate-800 flex items-center gap-2">
        <button
          onClick={handlePlace}
          className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/30 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Place on Grid</span>
        </button>

        {items.length > 0 && (
          <button
            onClick={exportJSON}
            className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all cursor-pointer"
            title="Export Layout JSON"
          >
            <Download className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
