import React from 'react';
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight, X, Sparkles, Zap } from 'lucide-react';
import { sound } from '../audio/soundEngine';

interface RoverHUDProps {
  speed: number;
  gemsCount: { collected: number; total: number };
  onClose: () => void;
  onDriveInput: (input: { forward: number; turn: number }) => void;
}

export const RoverHUD: React.FC<RoverHUDProps> = ({
  speed,
  gemsCount,
  onClose,
  onDriveInput
}) => {
  return (
    <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-4 md:p-6 z-40 select-none">
      {/* Top Rover Status Banner */}
      <div className="flex items-center justify-between w-full">
        <div className="pointer-events-auto flex items-center gap-3 bg-slate-900/90 backdrop-blur-2xl border border-sky-500/40 p-3 px-5 rounded-2xl shadow-2xl">
          <div className="w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-500/30 flex items-center justify-center text-sky-400">
            <Zap className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400 font-mono">
                ROVER DRIVE SYSTEM ONLINE
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            </div>
            <div className="text-xs text-slate-300">
              Drive with <kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 font-mono text-[11px]">WASD</kbd> or <kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 font-mono text-[11px]">Arrow Keys</kbd>
            </div>
          </div>
        </div>

        {/* Exit Drive Button */}
        <button
          id="btn-exit-drive"
          onClick={() => {
            sound.playClick();
            onClose();
          }}
          className="pointer-events-auto px-4 py-2.5 rounded-2xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-white font-semibold text-xs flex items-center gap-2 shadow-xl transition-all cursor-pointer"
        >
          <X className="w-4 h-4 text-red-400" />
          <span>Exit Vehicle</span>
        </button>
      </div>

      {/* Bottom Center Speedometer & Touch Controls */}
      <div className="flex items-end justify-between w-full">
        {/* Speedometer Gauge */}
        <div className="pointer-events-auto p-4 bg-slate-900/90 backdrop-blur-2xl border border-slate-800 rounded-3xl shadow-2xl flex items-center gap-4">
          <div className="text-center">
            <div className="text-3xl font-extrabold text-white font-mono tracking-tighter">
              {speed}
            </div>
            <div className="text-[10px] uppercase font-bold text-sky-400 tracking-wider">KM/H</div>
          </div>

          <div className="w-px h-10 bg-slate-800" />

          {/* Gem Collection Progress */}
          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-300">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Gems Collected</span>
            </div>
            <div className="text-sm font-bold text-white font-mono mt-0.5">
              {gemsCount.collected} / {gemsCount.total}
            </div>
          </div>
        </div>

        {/* Mobile Touch Steering D-Pad */}
        <div className="pointer-events-auto md:hidden grid grid-cols-3 gap-2 p-2 bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-2xl">
          <div />
          <button
            onPointerDown={() => onDriveInput({ forward: 1, turn: 0 })}
            onPointerUp={() => onDriveInput({ forward: 0, turn: 0 })}
            className="w-12 h-12 rounded-xl bg-slate-800 active:bg-sky-500 flex items-center justify-center text-white"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
          <div />

          <button
            onPointerDown={() => onDriveInput({ forward: 0, turn: -1 })}
            onPointerUp={() => onDriveInput({ forward: 0, turn: 0 })}
            className="w-12 h-12 rounded-xl bg-slate-800 active:bg-sky-500 flex items-center justify-center text-white"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <button
            onPointerDown={() => onDriveInput({ forward: -1, turn: 0 })}
            onPointerUp={() => onDriveInput({ forward: 0, turn: 0 })}
            className="w-12 h-12 rounded-xl bg-slate-800 active:bg-sky-500 flex items-center justify-center text-white"
          >
            <ArrowDown className="w-5 h-5" />
          </button>

          <button
            onPointerDown={() => onDriveInput({ forward: 0, turn: 1 })}
            onPointerUp={() => onDriveInput({ forward: 0, turn: 0 })}
            className="w-12 h-12 rounded-xl bg-slate-800 active:bg-sky-500 flex items-center justify-center text-white"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
