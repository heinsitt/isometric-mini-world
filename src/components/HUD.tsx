import React from 'react';
import { BiomeType, TimeOfDay, WeatherType, InteractionMode, WorldConfig } from '../types';
import { 
  Sun, Moon, Sunset, Zap, 
  CloudRain, Snowflake, Flower2, Sparkles, Eye,
  Compass, Car, Wrench, Camera, Volume2, VolumeX,
  RotateCw, Plus, Minus, Code2, Play, Pause,
  Layers, User
} from 'lucide-react';
import { sound } from '../audio/soundEngine';

interface HUDProps {
  config: WorldConfig;
  onChangeConfig: (newConfig: Partial<WorldConfig>) => void;
  mode: InteractionMode;
  onChangeMode: (mode: InteractionMode) => void;
  onOpenSnapshot: () => void;
  onOpenEmbed: () => void;
  onOpenProfileDrawer: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onRotateLeft: () => void;
  onRotateRight: () => void;
  onPresetAngle: (preset: 'isometric_nw' | 'isometric_ne' | 'isometric_se' | 'isometric_sw' | 'top') => void;
  gemsCount: { collected: number; total: number };
}

export const HUD: React.FC<HUDProps> = ({
  config,
  onChangeConfig,
  mode,
  onChangeMode,
  onOpenSnapshot,
  onOpenEmbed,
  onOpenProfileDrawer,
  onZoomIn,
  onZoomOut,
  onRotateLeft,
  onRotateRight,
  onPresetAngle,
  gemsCount
}) => {
  const biomes: { id: BiomeType; label: string; icon: string }[] = [
    { id: 'cyberpunk', label: 'Cyberpunk', icon: '🏙️' },
    { id: 'nordic', label: 'Cozy Alpine', icon: '🌲' },
    { id: 'space', label: 'Orbital Outpost', icon: '🚀' },
    { id: 'zen', label: 'Zen Sanctuary', icon: '🌸' }
  ];

  const times: { id: TimeOfDay; label: string; icon: React.ReactNode }[] = [
    { id: 'day', label: 'Day', icon: <Sun className="w-4 h-4 text-amber-400" /> },
    { id: 'sunset', label: 'Sunset', icon: <Sunset className="w-4 h-4 text-orange-400" /> },
    { id: 'night', label: 'Night', icon: <Moon className="w-4 h-4 text-sky-300" /> },
    { id: 'cyber', label: 'Cyber Glow', icon: <Zap className="w-4 h-4 text-pink-400" /> }
  ];

  const weathers: { id: WeatherType; label: string; icon: React.ReactNode }[] = [
    { id: 'clear', label: 'Clear Sky', icon: <Sun className="w-3.5 h-3.5" /> },
    { id: 'rain', label: 'Rain', icon: <CloudRain className="w-3.5 h-3.5 text-sky-400" /> },
    { id: 'snow', label: 'Snow', icon: <Snowflake className="w-3.5 h-3.5 text-cyan-200" /> },
    { id: 'sakura', label: 'Sakura Petals', icon: <Flower2 className="w-3.5 h-3.5 text-pink-400" /> },
    { id: 'fireflies', label: 'Fireflies', icon: <Sparkles className="w-3.5 h-3.5 text-yellow-300" /> }
  ];

  return (
    <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-4 md:p-6 select-none">
      {/* TOP BAR */}
      <div className="flex items-start justify-between gap-4">
        {/* App & Portfolio Branding */}
        <div className="pointer-events-auto flex items-center gap-3 bg-slate-900/80 backdrop-blur-xl border border-slate-700/60 p-2.5 px-4 rounded-2xl shadow-2xl">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 via-indigo-500 to-pink-500 flex items-center justify-center shadow-lg shadow-sky-500/20">
            <span className="text-xl">🪐</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-bold text-base text-white tracking-wide">The Isometric Mini-World</h1>
              <span className="text-[10px] uppercase font-semibold tracking-wider px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/30">
                Portfolio 3D
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium">Click buildings to inspect & explore</p>
          </div>

          <button
            id="btn-portfolio-drawer"
            onClick={() => {
              sound.playClick();
              onOpenProfileDrawer();
            }}
            className="ml-2 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-slate-600/50 flex items-center gap-1.5 transition-all cursor-pointer"
            title="Open Portfolio Overview"
          >
            <User className="w-3.5 h-3.5 text-sky-400" />
            <span className="hidden sm:inline">Overview</span>
          </button>
        </div>

        {/* Top Right Quick Actions */}
        <div className="pointer-events-auto flex items-center gap-2">
          {/* Gems counter pill */}
          <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-700/60 px-3 py-2 rounded-2xl flex items-center gap-2 text-xs font-medium text-amber-300 shadow-xl">
            <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
            <span>Gems: {gemsCount.collected} / {gemsCount.total}</span>
          </div>

          {/* Sound Mute Toggle */}
          <button
            id="btn-sound-toggle"
            onClick={() => {
              const next = !config.soundEnabled;
              onChangeConfig({ soundEnabled: next });
              sound.setMuted(!next);
              sound.playClick();
            }}
            className={`p-2.5 rounded-2xl border backdrop-blur-xl transition-all cursor-pointer ${
              config.soundEnabled 
                ? 'bg-slate-900/80 border-slate-700 text-sky-400 hover:bg-slate-800' 
                : 'bg-slate-900/50 border-slate-800 text-slate-500'
            }`}
            title={config.soundEnabled ? "Mute Ambient Sound" : "Enable Sound FX & Ambient"}
          >
            {config.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Photo Snapshot Mode */}
          <button
            id="btn-snapshot"
            onClick={() => {
              sound.playClick();
              onOpenSnapshot();
            }}
            className="p-2.5 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-slate-700 text-slate-200 backdrop-blur-xl transition-all cursor-pointer"
            title="Take Photo Snapshot"
          >
            <Camera className="w-4 h-4 text-indigo-400" />
          </button>

          {/* Embed in Portfolio Code */}
          <button
            id="btn-embed-portfolio"
            onClick={() => {
              sound.playClick();
              onOpenEmbed();
            }}
            className="px-3 py-2 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-semibold text-xs flex items-center gap-1.5 shadow-lg shadow-sky-500/25 transition-all cursor-pointer"
            title="Get Embed Code for your Portfolio Website"
          >
            <Code2 className="w-4 h-4" />
            <span className="hidden md:inline">Embed in My Portfolio</span>
          </button>
        </div>
      </div>

      {/* FLOATING CONTROLS DOCK (BOTTOM CENTER) */}
      <div className="flex flex-col items-center gap-3">
        {/* Biome / World Switcher Bar */}
        <div className="pointer-events-auto flex items-center gap-1.5 p-1.5 bg-slate-900/85 backdrop-blur-2xl border border-slate-700/80 rounded-2xl shadow-2xl overflow-x-auto max-w-full">
          {biomes.map(b => (
            <button
              key={b.id}
              id={`biome-btn-${b.id}`}
              onClick={() => {
                sound.playClick(750, 0.05);
                onChangeConfig({ biome: b.id });
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                config.biome === b.id
                  ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-lg shadow-sky-500/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <span>{b.icon}</span>
              <span>{b.label}</span>
            </button>
          ))}
        </div>

        {/* Secondary Sub-Controls Bar */}
        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 p-2 bg-slate-900/80 backdrop-blur-2xl border border-slate-800/80 rounded-2xl shadow-xl">
          {/* Modes */}
          <div className="flex items-center gap-1 pr-2 border-r border-slate-800">
            <button
              id="mode-explore"
              onClick={() => {
                sound.playClick();
                onChangeMode('explore');
              }}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
                mode === 'explore'
                  ? 'bg-slate-800 text-sky-400 border border-sky-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Explore</span>
            </button>

            <button
              id="mode-drive"
              onClick={() => {
                sound.playClick();
                onChangeMode('drive');
              }}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
                mode === 'drive'
                  ? 'bg-sky-500 text-white shadow-md shadow-sky-500/25'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Car className="w-3.5 h-3.5" />
              <span>Drive Rover</span>
            </button>

            <button
              id="mode-build"
              onClick={() => {
                sound.playClick();
                onChangeMode('build');
              }}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
                mode === 'build'
                  ? 'bg-indigo-500 text-white shadow-md shadow-indigo-500/25'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Wrench className="w-3.5 h-3.5" />
              <span>Diorama Builder</span>
            </button>
          </div>

          {/* Time of Day */}
          <div className="flex items-center gap-1 pr-2 border-r border-slate-800">
            {times.map(t => (
              <button
                key={t.id}
                id={`time-btn-${t.id}`}
                onClick={() => {
                  sound.playClick(650, 0.04);
                  onChangeConfig({ timeOfDay: t.id });
                }}
                className={`p-1.5 rounded-lg text-xs transition-all cursor-pointer ${
                  config.timeOfDay === t.id
                    ? 'bg-slate-800 text-white border border-slate-700'
                    : 'text-slate-500 hover:text-slate-300'
                }`}
                title={t.label}
              >
                {t.icon}
              </button>
            ))}
          </div>

          {/* Weather Dropdown / Quick Cycle */}
          <div className="flex items-center gap-1 pr-2 border-r border-slate-800">
            {weathers.map(w => (
              <button
                key={w.id}
                id={`weather-btn-${w.id}`}
                onClick={() => {
                  sound.playClick(700, 0.04);
                  onChangeConfig({ weather: w.id });
                }}
                className={`p-1.5 rounded-lg text-xs transition-all cursor-pointer ${
                  config.weather === w.id
                    ? 'bg-slate-800 text-sky-400 border border-slate-700'
                    : 'text-slate-500 hover:text-slate-300'
                }`}
                title={w.label}
              >
                {w.icon}
              </button>
            ))}
          </div>

          {/* Auto Rotate Toggle */}
          <button
            id="btn-auto-rotate"
            onClick={() => {
              sound.playClick();
              onChangeConfig({ autoRotate: !config.autoRotate });
            }}
            className={`p-1.5 rounded-lg text-xs flex items-center gap-1 transition-all cursor-pointer ${
              config.autoRotate
                ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
                : 'text-slate-500 hover:text-slate-300'
            }`}
            title="Auto-rotate Camera"
          >
            {config.autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span className="text-[11px] font-medium hidden sm:inline">Tour</span>
          </button>
        </div>
      </div>

      {/* RIGHT SIDEBAR: CAMERA CONTROLS */}
      <div className="pointer-events-auto absolute right-4 md:right-6 top-1/2 -translate-y-1/2 flex flex-col gap-2 bg-slate-900/80 backdrop-blur-xl border border-slate-700/60 p-2 rounded-2xl shadow-xl">
        <button
          id="cam-zoom-in"
          onClick={onZoomIn}
          className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 transition-all cursor-pointer"
          title="Zoom In"
        >
          <Plus className="w-4 h-4" />
        </button>

        <button
          id="cam-zoom-out"
          onClick={onZoomOut}
          className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 transition-all cursor-pointer"
          title="Zoom Out"
        >
          <Minus className="w-4 h-4" />
        </button>

        <div className="w-full h-px bg-slate-700/60 my-0.5" />

        <button
          id="cam-rotate-left"
          onClick={onRotateLeft}
          className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 transition-all cursor-pointer"
          title="Rotate Left 45°"
        >
          <RotateCw className="w-4 h-4 -scale-x-100" />
        </button>

        <button
          id="cam-rotate-right"
          onClick={onRotateRight}
          className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 transition-all cursor-pointer"
          title="Rotate Right 45°"
        >
          <RotateCw className="w-4 h-4" />
        </button>

        <div className="w-full h-px bg-slate-700/60 my-0.5" />

        {/* Isometric Preset Angles */}
        <button
          id="preset-iso-nw"
          onClick={() => onPresetAngle('isometric_nw')}
          className="px-1.5 py-1 rounded-lg text-[10px] font-bold bg-slate-800/60 hover:bg-sky-500 hover:text-white text-slate-400 transition-all cursor-pointer text-center"
          title="Isometric NW View"
        >
          ISO 1
        </button>

        <button
          id="preset-iso-ne"
          onClick={() => onPresetAngle('isometric_ne')}
          className="px-1.5 py-1 rounded-lg text-[10px] font-bold bg-slate-800/60 hover:bg-sky-500 hover:text-white text-slate-400 transition-all cursor-pointer text-center"
          title="Isometric NE View"
        >
          ISO 2
        </button>

        <button
          id="preset-top"
          onClick={() => onPresetAngle('top')}
          className="px-1.5 py-1 rounded-lg text-[10px] font-bold bg-slate-800/60 hover:bg-sky-500 hover:text-white text-slate-400 transition-all cursor-pointer text-center"
          title="Top-down Ortho View"
        >
          TOP
        </button>
      </div>
    </div>
  );
};
