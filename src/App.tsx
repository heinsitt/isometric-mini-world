/**
 * The Isometric Mini-World — 3D Interactive Portfolio Showcase
 * @license Apache-2.0
 */

import React, { useEffect, useRef, useState, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { IsometricEngine } from './three/IsometricEngine';
import { WorldConfig, InteractionMode, POIData, CollectibleGem, BuilderItem } from './types';
import { initialGems, biomePOIs } from './data/portfolioData';
import { HUD } from './components/HUD';
import { POIModal } from './components/POIModal';
import { RoverHUD } from './components/RoverHUD';
import { WorldBuilderPanel } from './components/WorldBuilderPanel';
import { SnapshotModal } from './components/SnapshotModal';
import { EmbedModal } from './components/EmbedModal';
import { PortfolioDrawer } from './components/PortfolioDrawer';
import { sound } from './audio/soundEngine';

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<IsometricEngine | null>(null);

  // Configuration State
  const [config, setConfig] = useState<WorldConfig>({
    biome: 'cyberpunk',
    timeOfDay: 'night',
    weather: 'rain',
    tiltShift: true,
    shadows: true,
    gridHelper: false,
    wireframe: false,
    clayMode: false,
    soundEnabled: true,
    autoRotate: false,
    bloomEffect: true
  });

  const [mode, setMode] = useState<InteractionMode>('explore');
  const [selectedPOI, setSelectedPOI] = useState<POIData | null>(null);
  const [gems, setGems] = useState<CollectibleGem[]>(initialGems);
  const [builderItems, setBuilderItems] = useState<BuilderItem[]>([]);
  const [roverSpeed, setRoverSpeed] = useState<number>(0);
  const [snapshotImg, setSnapshotImg] = useState<string | null>(null);
  const [isEmbedOpen, setIsEmbedOpen] = useState<boolean>(false);
  const [isProfileOpen, setIsProfileOpen] = useState<boolean>(false);

  // Helper to find POI data by ID
  const handleSelectPOI = useCallback((poiId: string) => {
    const list = biomePOIs[config.biome] || biomePOIs.cyberpunk;
    const found = list.find(p => p.id === poiId);
    if (found) {
      setSelectedPOI(found);
      engineRef.current?.focusOnPosition(found.position);
    }
  }, [config.biome]);

  // Gem collection logic
  const handleCollectGem = useCallback((gemId: string) => {
    setGems(prev => {
      const updated = prev.map(g => (g.id === gemId ? { ...g, collected: true } : g));
      engineRef.current?.updateGemCollected(gemId);

      const newlyCollected = updated.filter(g => g.collected).length;
      if (newlyCollected === updated.length) {
        // All gems collected celebration!
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 }
        });
      }
      return updated;
    });
  }, []);

  // Initialize Three.js Engine
  useEffect(() => {
    if (!containerRef.current) return;

    const engine = new IsometricEngine(
      containerRef.current,
      config,
      gems,
      {
        onSelectPOI: handleSelectPOI,
        onCollectGem: handleCollectGem,
        onRoverSpeedChange: (speed) => setRoverSpeed(speed)
      }
    );

    engineRef.current = engine;

    return () => {
      engine.destroy();
      engineRef.current = null;
    };
  }, []);

  // Update Config changes
  const handleConfigChange = (newConfig: Partial<WorldConfig>) => {
    setConfig(prev => {
      const next = { ...prev, ...newConfig };
      engineRef.current?.updateConfig(next);
      return next;
    });
  };

  // Update Interaction Mode
  const handleModeChange = (newMode: InteractionMode) => {
    setMode(newMode);
    if (newMode === 'drive') {
      engineRef.current?.setRoverActive(true);
    } else {
      engineRef.current?.setRoverActive(false);
    }

    if (newMode === 'tour') {
      handleConfigChange({ autoRotate: true });
    }
  };

  // World Builder handlers
  const handleAddBuilderItem = (item: BuilderItem) => {
    const updated = [...builderItems, item];
    setBuilderItems(updated);
    engineRef.current?.setBuilderItems(updated);
  };

  const handleRemoveBuilderItem = (id: string) => {
    const updated = builderItems.filter(it => it.id !== id);
    setBuilderItems(updated);
    engineRef.current?.setBuilderItems(updated);
  };

  const handleClearBuilderItems = () => {
    setBuilderItems([]);
    engineRef.current?.setBuilderItems([]);
  };

  // Capture Photo Snapshot
  const handleOpenSnapshot = () => {
    if (!engineRef.current) return;
    const dataUrl = engineRef.current.captureSnapshot();
    setSnapshotImg(dataUrl);
  };

  const collectedGemsCount = gems.filter(g => g.collected).length;

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-slate-950 select-none">
      {/* 3D WebGL Canvas Container */}
      <div 
        ref={containerRef} 
        id="isometric-canvas-root"
        className="w-full h-full cursor-grab active:cursor-grabbing"
      />

      {/* Tilt-Shift Miniature Depth Blur Overlay */}
      {config.tiltShift && (
        <div 
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 18%, rgba(0,0,0,1) 82%, rgba(0,0,0,0) 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 18%, rgba(0,0,0,1) 82%, rgba(0,0,0,0) 100%)',
            backdropFilter: 'blur(0px)'
          }}
        />
      )}

      {/* Top & Bottom Main HUD */}
      {mode !== 'drive' && (
        <HUD
          config={config}
          onChangeConfig={handleConfigChange}
          mode={mode}
          onChangeMode={handleModeChange}
          onOpenSnapshot={handleOpenSnapshot}
          onOpenEmbed={() => setIsEmbedOpen(true)}
          onOpenProfileDrawer={() => setIsProfileOpen(true)}
          onZoomIn={() => engineRef.current?.zoomIn()}
          onZoomOut={() => engineRef.current?.zoomOut()}
          onRotateLeft={() => engineRef.current?.rotateLeft()}
          onRotateRight={() => engineRef.current?.rotateRight()}
          onPresetAngle={(preset) => engineRef.current?.setCameraPreset(preset)}
          gemsCount={{ collected: collectedGemsCount, total: gems.length }}
        />
      )}

      {/* Rover Driving Mode HUD */}
      {mode === 'drive' && (
        <RoverHUD
          speed={roverSpeed}
          gemsCount={{ collected: collectedGemsCount, total: gems.length }}
          onClose={() => handleModeChange('explore')}
          onDriveInput={(input) => engineRef.current?.driveRover(input)}
        />
      )}

      {/* Diorama Builder Panel */}
      {mode === 'build' && (
        <WorldBuilderPanel
          items={builderItems}
          onAddItem={handleAddBuilderItem}
          onRemoveItem={handleRemoveBuilderItem}
          onClearItems={handleClearBuilderItems}
          onClose={() => handleModeChange('explore')}
        />
      )}

      {/* Building / POI Details Modal */}
      {selectedPOI && (
        <POIModal
          poi={selectedPOI}
          onClose={() => setSelectedPOI(null)}
        />
      )}

      {/* High-res Snapshot Filter & Download Modal */}
      {snapshotImg && (
        <SnapshotModal
          imageSrc={snapshotImg}
          onClose={() => setSnapshotImg(null)}
        />
      )}

      {/* Embed in Portfolio Website Modal */}
      {isEmbedOpen && (
        <EmbedModal
          onClose={() => setIsEmbedOpen(false)}
        />
      )}

      {/* Full Portfolio Overview Drawer */}
      <PortfolioDrawer
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        onJumpToPOI={handleSelectPOI}
        currentBiome={config.biome}
      />
    </main>
  );
}
