'use client';

import { useState, useEffect } from 'react';
import { InputPanel } from '@/components/InputPanel';
import { AnalyzerPanel } from '@/components/AnalyzerPanel';
import { SimulationPanel } from '@/components/SimulationPanel';
import { MiniMap } from '@/components/MiniMap';
import { FishDatabase } from '@/components/FishDatabase';
import { RodTiers } from '@/components/RodTiers';
import { RedeemCodes } from '@/components/RedeemCodes';
import { PhaseGuide } from '@/components/PhaseGuide';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';

export default function Home() {
  const [location, setLocation] = useState('Ocean');
  const [rngData, setRngData] = useState<any>(null);
  const [simData, setSimData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-teal-900/30 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-3xl">🎣</div>
              <div>
                <h1 className="text-2xl font-bold text-white">Fish It RNG Calculator</h1>
                <p className="text-xs text-slate-400">Phase & Secret Probability Analyzer v1.0</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-teal-400">November 2025</p>
              <p className="text-xs text-slate-500">Location-Aware Intelligence</p>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-4">
          {/* Sidebar: Mini Map */}
          <aside className="lg:col-span-1">
            <MiniMap currentLocation={location} onLocationChange={setLocation} />
          </aside>

          {/* Main Content: Three Panel Grid */}
          <div className="lg:col-span-3">
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Input Panel */}
              <div className="lg:col-span-1">
                <InputPanel
                  location={location}
                  onLocationChange={setLocation}
                  onAnalyze={(data) => setRngData(data)}
                  onSimulate={(data) => setSimData(data)}
                  setLoading={setLoading}
                />
              </div>

              {/* Analyzer Panel */}
              <div className="lg:col-span-1">
                <AnalyzerPanel data={rngData} />
              </div>

              {/* Simulation Panel */}
              <div className="lg:col-span-1">
                <SimulationPanel data={simData} loading={loading} />
              </div>
            </div>

            {/* Info Tabs */}
            <Card className="mt-8 border-teal-900/30 bg-slate-950/50">
              <Tabs defaultValue="fish" className="w-full">
                <TabsList className="w-full justify-start border-b border-teal-900/30 rounded-none bg-transparent p-0">
                  <TabsTrigger value="fish" className="rounded-none border-b-2 border-transparent data-[state=active]:border-teal-500 text-slate-400 data-[state=active]:text-teal-400">
                    Fish Database
                  </TabsTrigger>
                  <TabsTrigger value="rods" className="rounded-none border-b-2 border-transparent data-[state=active]:border-teal-500 text-slate-400 data-[state=active]:text-teal-400">
                    Rod Tiers
                  </TabsTrigger>
                  <TabsTrigger value="codes" className="rounded-none border-b-2 border-transparent data-[state=active]:border-teal-500 text-slate-400 data-[state=active]:text-teal-400">
                    Redeem Codes
                  </TabsTrigger>
                  <TabsTrigger value="guide" className="rounded-none border-b-2 border-transparent data-[state=active]:border-teal-500 text-slate-400 data-[state=active]:text-teal-400">
                    Phase Guide
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="fish" className="p-4">
                  <FishDatabase location={location} />
                </TabsContent>
                <TabsContent value="rods" className="p-4">
                  <RodTiers location={location} />
                </TabsContent>
                <TabsContent value="codes" className="p-4">
                  <RedeemCodes />
                </TabsContent>
                <TabsContent value="guide" className="p-4">
                  <PhaseGuide />
                </TabsContent>
              </Tabs>
            </Card>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-teal-900/30 bg-slate-950/50 mt-12 py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center text-sm text-slate-500">
            <p>Fish It RNG Calculator v1.0 | Created with by Roblox Fishing Enthusiasts | MIT License</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
