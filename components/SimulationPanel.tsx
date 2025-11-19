'use client';

import { Card } from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';

interface SimulationPanelProps {
  data: any;
  loading: boolean;
}

export function SimulationPanel({ data, loading }: SimulationPanelProps) {
  if (loading) {
    return (
      <Card className="border-teal-900/30 bg-slate-900/50 p-6 flex items-center justify-center min-h-48">
        <div className="flex flex-col items-center gap-2">
          <Spinner />
          <p className="text-slate-400 text-sm">Running 10,000 simulations...</p>
        </div>
      </Card>
    );
  }

  if (!data) {
    return (
      <Card className="border-teal-900/30 bg-slate-900/50 p-6">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-white mb-4">
          <span>⚡</span> Simulation
        </h2>
        <p className="text-slate-400 text-center py-8">Click "Run Simulation"</p>
      </Card>
    );
  }

  return (
    <Card className="border-teal-900/30 bg-slate-900/50 p-6">
      <h2 className="flex items-center gap-2 text-lg font-semibold text-white mb-4">
        <span>⚡</span> Monte Carlo Results
      </h2>

      <div className="space-y-4">
        {/* Success Rate */}
        <div className="bg-gradient-to-r from-emerald-900/30 to-teal-900/30 p-4 rounded-lg border border-emerald-900/30">
          <p className="text-xs font-medium text-emerald-400 mb-1">Success Rate</p>
          <p className="text-2xl font-bold text-emerald-400">{data.success_rate}%</p>
        </div>

        {/* Estimated Time */}
        <div className="bg-gradient-to-r from-blue-900/30 to-slate-900/30 p-4 rounded-lg border border-blue-900/30">
          <p className="text-xs font-medium text-blue-400 mb-1">Estimated Time</p>
          <p className="text-xl font-bold text-blue-400">~{data.estimated_time_minutes} min</p>
        </div>

        {/* Phase Distribution */}
        <div className="bg-slate-800/30 p-3 rounded-lg border border-slate-700/30">
          <p className="text-xs font-medium text-slate-300 mb-3">Phase Distribution</p>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-400">Phase 1</span>
              <span className="text-slate-200">{data.chart_data?.phase_distribution?.phase_1?.toFixed(1) || 0}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Phase 2</span>
              <span className="text-slate-200">{data.chart_data?.phase_distribution?.phase_2?.toFixed(1) || 0}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Phase 3</span>
              <span className="text-slate-200">{data.chart_data?.phase_distribution?.phase_3?.toFixed(1) || 0}%</span>
            </div>
          </div>
        </div>

        {/* Location Variance */}
        <div className="text-xs text-slate-400 text-center">
          Location Variance: <span className="text-teal-400 font-medium">{data.location_variance}</span>
        </div>
      </div>
    </Card>
  );
}
