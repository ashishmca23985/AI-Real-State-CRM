'use client';
import Layout from '@/components/Layout';
import Badge from '@/components/Badge';
import { agents } from '@/lib/data';
import { Phone, Mail, TrendingUp, Handshake, Users } from 'lucide-react';

const fmt = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(1)}Cr` : `₹${(n / 100000).toFixed(1)}L`;

const avatarColors = ['bg-blue-500', 'bg-purple-500', 'bg-emerald-500', 'bg-orange-500', 'bg-red-500'];

export default function AgentsPage() {
  return (
    <Layout title="Agent Management">
      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
          <p className="text-2xl font-bold text-slate-800">{agents.length}</p>
          <p className="text-xs text-slate-500 mt-1">Total Team Members</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
          <p className="text-2xl font-bold text-slate-800">{agents.filter(a => a.role === 'Agent').length}</p>
          <p className="text-xs text-slate-500 mt-1">Active Agents</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
          <p className="text-2xl font-bold text-slate-800">{agents.reduce((s, a) => s + a.dealsClosed, 0)}</p>
          <p className="text-xs text-slate-500 mt-1">Total Deals Closed</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
          <p className="text-2xl font-bold text-slate-800">{fmt(agents.reduce((s, a) => s + a.revenue, 0))}</p>
          <p className="text-xs text-slate-500 mt-1">Total Revenue</p>
        </div>
      </div>

      {/* Agent Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {agents.map((agent, i) => (
          <div key={agent.id} className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-2xl ${avatarColors[i % avatarColors.length]} flex items-center justify-center text-white font-bold text-xl`}>
                  {agent.avatar}
                </div>
                <div>
                  <p className="font-bold text-slate-800 text-lg">{agent.name}</p>
                  <Badge label={agent.role} />
                </div>
              </div>
            </div>

            <div className="space-y-2 mb-5">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Phone className="w-4 h-4 text-slate-400" />{agent.phone}
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Mail className="w-4 h-4 text-slate-400" />{agent.email}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-100">
              <div className="text-center">
                <div className="flex justify-center mb-1">
                  <Users className="w-4 h-4 text-blue-500" />
                </div>
                <p className="font-bold text-slate-800">{agent.leadsAssigned}</p>
                <p className="text-xs text-slate-400">Leads</p>
              </div>
              <div className="text-center">
                <div className="flex justify-center mb-1">
                  <Handshake className="w-4 h-4 text-emerald-500" />
                </div>
                <p className="font-bold text-slate-800">{agent.dealsClosed}</p>
                <p className="text-xs text-slate-400">Deals</p>
              </div>
              <div className="text-center">
                <div className="flex justify-center mb-1">
                  <TrendingUp className="w-4 h-4 text-orange-500" />
                </div>
                <p className="font-bold text-slate-800 text-sm">{agent.revenue > 0 ? fmt(agent.revenue) : '—'}</p>
                <p className="text-xs text-slate-400">Revenue</p>
              </div>
            </div>

            {agent.leadsAssigned > 0 && (
              <div className="mt-4">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                  <span>Conversion Rate</span>
                  <span className="font-medium text-slate-700">{((agent.dealsClosed / agent.leadsAssigned) * 100).toFixed(0)}%</span>
                </div>
                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-500 rounded-full"
                    style={{ width: `${(agent.dealsClosed / agent.leadsAssigned) * 100}%` }}
                  />
                </div>
              </div>
            )}

            <p className="text-xs text-slate-400 mt-3">Joined: {agent.joinedAt}</p>
          </div>
        ))}
      </div>
    </Layout>
  );
}
