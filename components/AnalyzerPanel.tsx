'use client';

import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface AnalyzerPanelProps {
  data: any;
}

export function AnalyzerPanel({ data }: AnalyzerPanelProps) {
  if (!data) {
    return (
      <Card className="border-teal-900/30 bg-slate-900/50 p-6">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-white mb-4">
          <span>🔍</span> Phase Analysis
        </h2>
        <p className="text-slate-400 text-center py-8">Enter data and click "Calculate RNG"</p>
      </Card>
    );
  }

  const phaseColors = {
    1: 'bg-blue-500',
    2: 'bg-purple-500',
    3: 'bg-orange-500',
  };

  return (
    <Card className="border-teal-900/30 bg-slate-900/50 p-6">
      <h2 className="flex items-center gap-2 text-lg font-semibold text-white mb-4">
        <span>🔍</span> Phase Analysis
      </h2>

      <div className="space-y-4">
        {/* Phase Badge */}
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-slate-300">Current Phase</span>
          <span className={`px-3 py-1 rounded-full text-white font-bold ${phaseColors[data.phase as keyof typeof phaseColors]}`}>
            Phase {data.phase}
          </span>
        </div>

        {/* Secret Chance */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-300">Secret Chance</span>
            <span className="text-lg font-bold text-teal-400">{data.secret_chance}%</span>
          </div>
          <Progress value={Math.min(data.secret_chance * 5, 100)} className="h-2" />
        </div>

        {/* Probability */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-300">Before 4500</span>
            <span className="text-lg font-bold text-emerald-400">{data.probability_before_4500}%</span>
          </div>
          <Progress value={data.probability_before_4500} className="h-2" />
        </div>

        {/* Location Tip */}
        {data.location_tip && (
          <div className="mt-4 p-3 rounded-lg bg-slate-800/50 border border-teal-900/30">
            <p className="text-xs font-medium text-slate-400 mb-1">Location Boost</p>
            <p className="text-sm text-slate-200">{data.location_tip}</p>
          </div>
        )}

        {/* Recommendation */}
        <div className="mt-4 p-3 rounded-lg bg-teal-950/30 border border-teal-900/30">
          <p className="text-xs font-medium text-teal-400 mb-1">📍 Recommendation</p>
          <p className="text-sm text-slate-200">{data.recommendation}</p>
        </div>
      </div>
    </Card>
  );
}
