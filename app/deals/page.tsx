'use client';
import { useState } from 'react';
import Layout from '@/components/Layout';
import Badge from '@/components/Badge';
import { deals as initialDeals } from '@/lib/data';
import { Deal, DealStage } from '@/lib/types';
import { TrendingUp, IndianRupee } from 'lucide-react';

const stages: DealStage[] = ['Inquiry', 'Negotiation', 'Agreement', 'Closed'];

const stageColors: Record<DealStage, string> = {
  Inquiry: 'bg-blue-50 border-blue-200',
  Negotiation: 'bg-yellow-50 border-yellow-200',
  Agreement: 'bg-purple-50 border-purple-200',
  Closed: 'bg-emerald-50 border-emerald-200',
};

const stageHeader: Record<DealStage, string> = {
  Inquiry: 'bg-blue-500',
  Negotiation: 'bg-yellow-500',
  Agreement: 'bg-purple-500',
  Closed: 'bg-emerald-500',
};

const fmt = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)}Cr` : `₹${(n / 100000).toFixed(1)}L`;

export default function DealsPage() {
  const [deals, setDeals] = useState<Deal[]>(initialDeals);
  const [dragging, setDragging] = useState<string | null>(null);

  const moveStage = (id: string, stage: DealStage) => {
    setDeals(prev => prev.map(d => d.id === id ? { ...d, stage } : d));
  };

  const totalPipelineValue = deals.filter(d => d.stage !== 'Closed').reduce((s, d) => s + d.value, 0);
  const closedValue = deals.filter(d => d.stage === 'Closed').reduce((s, d) => s + d.value, 0);
  const totalCommission = deals.reduce((s, d) => s + d.commission, 0);

  return (
    <Layout title="Deal Pipeline">
      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Pipeline Value</p>
            <p className="text-lg font-bold text-slate-800">{fmt(totalPipelineValue)}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
            <IndianRupee className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Closed Revenue</p>
            <p className="text-lg font-bold text-slate-800">{fmt(closedValue)}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
            <IndianRupee className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Total Commission</p>
            <p className="text-lg font-bold text-slate-800">{fmt(totalCommission)}</p>
          </div>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stages.map(stage => {
          const stageDeals = deals.filter(d => d.stage === stage);
          const stageValue = stageDeals.reduce((s, d) => s + d.value, 0);

          return (
            <div
              key={stage}
              className="bg-slate-50 rounded-xl border border-slate-200 flex flex-col min-h-64"
              onDragOver={e => e.preventDefault()}
              onDrop={e => {
                e.preventDefault();
                if (dragging) moveStage(dragging, stage);
                setDragging(null);
              }}
            >
              {/* Column header */}
              <div className={`${stageHeader[stage]} rounded-t-xl px-4 py-3 flex items-center justify-between`}>
                <div>
                  <p className="font-semibold text-white text-sm">{stage}</p>
                  <p className="text-white/70 text-xs">{fmt(stageValue)}</p>
                </div>
                <span className="bg-white/20 text-white text-xs font-bold px-2 py-0.5 rounded-full">{stageDeals.length}</span>
              </div>

              {/* Cards */}
              <div className="flex-1 p-3 space-y-3 overflow-y-auto">
                {stageDeals.map(deal => (
                  <div
                    key={deal.id}
                    draggable
                    onDragStart={() => setDragging(deal.id)}
                    onDragEnd={() => setDragging(null)}
                    className={`rounded-lg border p-3 cursor-grab active:cursor-grabbing shadow-sm hover:shadow-md transition-all ${stageColors[stage]} ${dragging === deal.id ? 'opacity-50' : ''}`}
                  >
                    <p className="font-semibold text-slate-800 text-sm mb-1">{deal.propertyTitle}</p>
                    <p className="text-xs text-slate-500 mb-2">{deal.clientName}</p>
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-bold text-blue-700 text-sm">{fmt(deal.value)}</p>
                      <p className="text-xs text-emerald-600">Com: {fmt(deal.commission)}</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-5 h-5 rounded-full bg-slate-400 flex items-center justify-center text-white text-xs font-bold">{deal.agentName.charAt(0)}</div>
                      <span className="text-xs text-slate-500">{deal.agentName}</span>
                    </div>
                    {deal.notes && (
                      <p className="text-xs text-slate-400 mt-2 italic truncate">{deal.notes}</p>
                    )}
                    {/* Quick move buttons */}
                    <div className="flex gap-1 mt-2">
                      {stages.filter(s => s !== stage).map(s => (
                        <button
                          key={s}
                          onClick={() => moveStage(deal.id, s)}
                          className="text-xs bg-white border border-slate-200 px-2 py-0.5 rounded hover:bg-slate-100 text-slate-500 transition-colors"
                        >
                          → {s}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
                {stageDeals.length === 0 && (
                  <div className="text-center py-8 text-slate-300 text-xs">Drop deals here</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Layout>
  );
}
