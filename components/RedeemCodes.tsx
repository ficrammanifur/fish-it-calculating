'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Copy, Check } from 'lucide-react';

interface Code {
  code: string;
  reward: string;
  expiry_date?: string;
  status: string;
}

export function RedeemCodes() {
  const [codes, setCodes] = useState<Code[]>([]);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    const fetchCodes = async () => {
      setLoading(true);
      try {
        const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
        const response = await fetch(`${API_URL}/api/codes`);
        const data = await response.json();
        setCodes(data);
      } catch (error) {
        console.error('Error fetching codes:', error);
      }
      setLoading(false);
    };

    fetchCodes();
  }, []);

  const copyToClipboard = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(code);
    setTimeout(() => setCopied(null), 2000);
  };

  if (loading) {
    return <p className="text-slate-400 text-center py-4">Loading codes...</p>;
  }

  return (
    <div className="space-y-3 max-h-96 overflow-y-auto">
      {codes.map((code) => (
        <div key={code.code} className="p-4 bg-slate-800 rounded-lg border border-slate-700">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="font-mono font-bold text-teal-400 text-sm">{code.code}</h3>
              <p className="text-sm text-slate-300 mt-1">{code.reward}</p>
            </div>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => copyToClipboard(code.code)}
              className="h-8 w-8 p-0"
            >
              {copied === code.code ? (
                <Check className="w-4 h-4 text-emerald-400" />
              ) : (
                <Copy className="w-4 h-4 text-slate-400" />
              )}
            </Button>
          </div>
          {code.expiry_date && (
            <p className="text-xs text-slate-500">Expires: {code.expiry_date}</p>
          )}
        </div>
      ))}
    </div>
  );
}
