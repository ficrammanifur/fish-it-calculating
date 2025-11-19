'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

interface Fish {
  name: string;
  rarity: string;
  catch_rate: number;
  locations: string[];
  added_date?: string;
}

interface FishDatabaseProps {
  location?: string;
}

const RARITY_COLORS = {
  'Common': 'bg-gray-600',
  'Uncommon': 'bg-green-600',
  'Rare': 'bg-blue-600',
  'Epic': 'bg-purple-600',
  'Legendary': 'bg-yellow-600',
  'Mythic': 'bg-red-600',
  'Secret': 'bg-pink-600',
};

export function FishDatabase({ location }: FishDatabaseProps) {
  const [fish, setFish] = useState<Fish[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchFish = async () => {
      setLoading(true);
      try {
        const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
        const url = location
          ? `${API_URL}/api/fish?location=${location}`
          : `${API_URL}/api/fish`;
        const response = await fetch(url);
        const data = await response.json();
        setFish(data);
      } catch (error) {
        console.error('Error fetching fish:', error);
      }
      setLoading(false);
    };

    fetchFish();
  }, [location]);

  const filteredFish = fish.filter(f =>
    f.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-3">
      <Input
        placeholder="Search fish..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="bg-slate-800 border-slate-700"
      />

      {loading ? (
        <p className="text-slate-400 text-center py-4">Loading...</p>
      ) : (
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {filteredFish.map((f) => (
            <div key={f.name} className="p-3 bg-slate-800 rounded-lg border border-slate-700">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-medium text-white text-sm">{f.name}</h3>
                <Badge className={`${RARITY_COLORS[f.rarity as keyof typeof RARITY_COLORS]} text-white text-xs`}>
                  {f.rarity}
                </Badge>
              </div>
              <p className="text-xs text-slate-400 mb-1">Catch Rate: {f.catch_rate}%</p>
              <p className="text-xs text-slate-500">{f.locations.join(', ')}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
