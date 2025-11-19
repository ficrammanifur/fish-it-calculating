'use client';

import { Card } from '@/components/ui/card';

export function PhaseGuide() {
  return (
    <div className="space-y-4">
      {/* Phase 1 */}
      <div className="p-4 bg-blue-950/30 rounded-lg border border-blue-900/30">
        <h3 className="font-semibold text-blue-400 mb-2 text-sm">Phase 1: Foundation</h3>
        <ul className="text-xs text-slate-300 space-y-1 ml-4">
          <li>• Total Fish: 0-500</li>
          <li>• Goal: 1-2 Legendary Fish</li>
          <li>• Rod Recommendation: Starter / Bamboo Rod</li>
          <li>• Strategy: Farm common fish and legendary spawns</li>
        </ul>
      </div>

      {/* Phase 2 */}
      <div className="p-4 bg-purple-950/30 rounded-lg border border-purple-900/30">
        <h3 className="font-semibold text-purple-400 mb-2 text-sm">Phase 2: Escalation</h3>
        <ul className="text-xs text-slate-300 space-y-1 ml-4">
          <li>• Total Fish: 501-1500</li>
          <li>• Goal: At least 1 Mythic Fish</li>
          <li>• Rod Recommendation: Angler / Astral Rod</li>
          <li>• Strategy: Target high-tier spawn locations</li>
        </ul>
      </div>

      {/* Phase 3 */}
      <div className="p-4 bg-orange-950/30 rounded-lg border border-orange-900/30">
        <h3 className="font-semibold text-orange-400 mb-2 text-sm">Phase 3: Secret Hunt</h3>
        <ul className="text-xs text-slate-300 space-y-1 ml-4">
          <li>• Total Fish: 1501-4500+</li>
          <li>• Goal: High Legend & Myth Ratios</li>
          <li>• Rod Recommendation: Ares / Element Rod</li>
          <li>• Strategy: Farm elite locations for secret spawn</li>
        </ul>
      </div>

      {/* Tips */}
      <Card className="p-4 bg-teal-950/30 border-teal-900/30">
        <h3 className="font-semibold text-teal-400 mb-2 text-sm">Pro Tips</h3>
        <ul className="text-xs text-slate-300 space-y-1 ml-4">
          <li>• Use luck charms to boost secret chance</li>
          <li>• Switch locations to optimize farming</li>
          <li>• Respawn in private servers for efficiency</li>
          <li>• Monitor your current phase progression</li>
        </ul>
      </Card>
    </div>
  );
}
