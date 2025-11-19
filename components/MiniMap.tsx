'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';

const ISLANDS = [
  { name: 'Ocean', x: 50, y: 30, color: 'bg-blue-600' },
  { name: 'Fisherman Island', x: 30, y: 50, color: 'bg-green-600' },
  { name: 'Lost Isle', x: 70, y: 70, color: 'bg-purple-600' },
  { name: 'Coral Reefs', x: 45, y: 75, color: 'bg-cyan-600' },
  { name: 'Ancient Jungle', x: 75, y: 45, color: 'bg-emerald-600' },
];

interface MiniMapProps {
  currentLocation: string;
  onLocationChange: (location: string) => void;
}

export function MiniMap({ currentLocation, onLocationChange }: MiniMapProps) {
  return (
    <Card className="border-teal-900/30 bg-slate-900/50 p-4 h-fit">
      <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
        <span>🗺️</span> Islands
      </h3>
      
      <div className="relative w-full aspect-square bg-slate-800 rounded-lg border border-slate-700 overflow-hidden">
        {/* Water background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-700 to-slate-800" />
        
        {/* Islands */}
        {ISLANDS.map((island) => (
          <button
            key={island.name}
            onClick={() => onLocationChange(island.name)}
            className={`absolute w-8 h-8 rounded-full transform -translate-x-1/2 -translate-y-1/2 transition-all hover:scale-110 border-2 ${
              currentLocation === island.name
                ? 'border-teal-400 ring-2 ring-teal-400 scale-125'
                : 'border-slate-400'
            } ${island.color}`}
            style={{ left: `${island.x}%`, top: `${island.y}%` }}
            title={island.name}
          />
        ))}
      </div>

      {/* Current location info */}
      <div className="mt-3 text-xs text-slate-400">
        <p className="font-medium text-slate-300">Current: {currentLocation}</p>
      </div>
    </Card>
  );
}
