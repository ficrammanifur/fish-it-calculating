'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';

const LOCATIONS = [
  'Ocean',
  'Fisherman Island',
  'Kohana Island',
  'Kohana Volcano',
  'Coral Reefs',
  'Esoteric Depths',
  'Tropical Grove',
  'Crater Island',
  'Lost Isle',
  'Ancient Jungle',
  'Underground Cellar',
];

interface InputPanelProps {
  location: string;
  onLocationChange: (location: string) => void;
  onAnalyze: (data: any) => void;
  onSimulate: (data: any) => void;
  setLoading: (loading: boolean) => void;
}

export function InputPanel({
  location,
  onLocationChange,
  onAnalyze,
  onSimulate,
  setLoading,
}: InputPanelProps) {
  const [totalFish, setTotalFish] = useState(1400);
  const [legendary, setLegendary] = useState(9);
  const [mythic, setMythic] = useState(3);
  const [luckBonus, setLuckBonus] = useState(0);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

  const handleAnalyze = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/calculate_rng`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          total_fish: totalFish,
          legendary_fish: legendary,
          mythic_fish: mythic,
          luck_bonus: luckBonus,
          location,
        }),
      });
      const data = await response.json();
      onAnalyze(data);
    } catch (error) {
      console.error('Error:', error);
    }
    setLoading(false);
  };

  const handleSimulate = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/simulate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          total_fish: totalFish,
          legendary_fish: legendary,
          mythic_fish: mythic,
          luck_bonus: luckBonus,
          location,
          iterations: 10000,
        }),
      });
      const data = await response.json();
      onSimulate(data);
    } catch (error) {
      console.error('Error:', error);
    }
    setLoading(false);
  };

  return (
    <Card className="border-teal-900/30 bg-slate-900/50 p-6">
      <div className="space-y-4">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
          <span>📊</span> Input Data
        </h2>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">Total Fish Caught</label>
          <Input
            type="number"
            value={totalFish}
            onChange={(e) => setTotalFish(Number(e.target.value))}
            className="bg-slate-800 border-slate-700"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">Legendary Fish</label>
          <Input
            type="number"
            value={legendary}
            onChange={(e) => setLegendary(Number(e.target.value))}
            className="bg-slate-800 border-slate-700"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">Mythic Fish</label>
          <Input
            type="number"
            value={mythic}
            onChange={(e) => setMythic(Number(e.target.value))}
            className="bg-slate-800 border-slate-700"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">
            Luck Bonus: {luckBonus}%
          </label>
          <Slider
            value={[luckBonus]}
            onValueChange={(v) => setLuckBonus(v[0])}
            min={0}
            max={50}
            step={1}
            className="w-full"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">Current Location</label>
          <Select value={location} onValueChange={onLocationChange}>
            <SelectTrigger className="bg-slate-800 border-slate-700">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {LOCATIONS.map((loc) => (
                <SelectItem key={loc} value={loc}>
                  {loc}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-2 pt-4">
          <Button
            onClick={handleAnalyze}
            className="w-full bg-teal-600 hover:bg-teal-700 text-white"
          >
            Calculate RNG
          </Button>
          <Button
            onClick={handleSimulate}
            variant="outline"
            className="w-full border-teal-600 text-teal-400 hover:bg-teal-950"
          >
            Run Simulation
          </Button>
        </div>
      </div>
    </Card>
  );
}
