'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Rod {
  name: string;
  tier: string;
  luck: number;
  speed: number;
  price: number;
  locations: string[];
}

interface RodTiersProps {
  location?: string;
}

const ROD_TIERS = {
  'Secret': 'bg-gradient-to-r from-pink-900 to-pink-800',
  'Mythic': 'bg-gradient-to-r from-red-900 to-red-800',
  'Legendary': 'bg-gradient-to-r from-yellow-900 to-yellow-800',
  'Epic': 'bg-gradient-to-r from-purple-900 to-purple-800',
};

export function RodTiers({ location }: RodTiersProps) {
  const [rods, setRods] = useState<Rod[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchTiers = async () => {
      setLoading(true);
      try {
        const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
        const response = await fetch(`${API_URL}/api/tiers`);
        const data = await response.json();
        
        // Flatten rod tiers
        const allRods: Rod[] = [];
        Object.values(data.rods).forEach((tier: any) => {
          if (Array.isArray(tier)) {
            allRods.push(...tier);
          }
        });
        
        setRods(allRods);
      } catch (error) {
        console.error('Error fetching rods:', error);
      }
      setLoading(false);
    };

    fetchTiers();
  }, []);

  const groupedByTier = rods.reduce((acc, rod) => {
    if (!acc[rod.tier]) acc[rod.tier] = [];
    acc[rod.tier].push(rod);
    return acc;
  }, {} as Record<string, Rod[]>);

  if (loading) {
    return <p className="text-slate-400 text-center py-4">Loading rod tiers...</p>;
  }

  return (
    <div className="space-y-4">
      {Object.entries(groupedByTier).map(([tier, tierRods]) => (
        <div key={tier} className="space-y-2">
          <h3 className={`font-semibold text-sm px-3 py-2 rounded ${ROD_TIERS[tier as keyof typeof ROD_TIERS] || 'bg-slate-700'} text-white`}>
            {tier} Tier
          </h3>
          {tierRods.map((rod) => (
            <div key={rod.name} className="p-3 bg-slate-800 rounded-lg border border-slate-700">
              <h4 className="font-medium text-white text-sm mb-1">{rod.name}</h4>
              <div className="grid grid-cols-2 gap-2 text-xs text-slate-400 mb-2">
                <p>Luck: <span className="text-teal-400 font-semibold">{rod.luck}%</span></p>
                <p>Speed: <span className="text-blue-400 font-semibold">{rod.speed}%</span></p>
              </div>
              <p className="text-xs text-emerald-400">Price: {rod.price.toLocaleString()} Gems</p>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
