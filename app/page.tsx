'use client';
import Layout from '@/components/Layout';
import StatCard from '@/components/StatCard';
import Badge from '@/components/Badge';
import { leads, deals, properties, agents, activities, monthlyData, leadSourceData } from '@/lib/data';
import { Users, Building2, Handshake, TrendingUp, Clock } from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';

const COLORS = ['#3b82f6', '#8b5cf6', '#f59e0b', '#10b981', '#ef4444'];

const fmt = (n: number) =>
  n >= 10000000 ? `₹${(n / 10000000).toFixed(1)}Cr`
  : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L`
  : `₹${n.toLocaleString()}`;

export default function DashboardPage() {
  const totalRevenue = deals.filter(d => d.stage === 'Closed').reduce((s, d) => s + d.value, 0);
  const activeDeals = deals.filter(d => d.stage !== 'Closed').length;
  const availableProps = properties.filter(p => p.status === 'Available').length;

  return (
    <Layout title="Dashboard">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <StatCard title="Total Leads" value={leads.length} change="12%" positive icon={Users} color="bg-blue-500" />
        <StatCard title="Active Deals" value={activeDeals} change="8%" positive icon={Handshake} color="bg-purple-500" />
        <StatCard title="Available Properties" value={availableProps} change="3%" positive={false} icon={Building2} color="bg-emerald-500" />
        <StatCard title="Revenue (Closed)" value={fmt(totalRevenue)} change="24%" positive icon={TrendingUp} color="bg-orange-500" />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <div className="lg:col-span-2 bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <h2 className="text-sm font-semibold text-slate-700 mb-4">Monthly Performance</h2>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorDeals" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.15}/>
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="leads" stroke="#3b82f6" fill="url(#colorLeads)" strokeWidth={2} name="Leads" />
              <Area type="monotone" dataKey="deals" stroke="#8b5cf6" fill="url(#colorDeals)" strokeWidth={2} name="Deals" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <h2 className="text-sm font-semibold text-slate-700 mb-4">Lead Sources</h2>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={leadSourceData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value">
                {leadSourceData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {leadSourceData.map((item, i) => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: COLORS[i] }} />
                  <span className="text-slate-600">{item.name}</span>
                </div>
                <span className="font-semibold text-slate-700">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <div className="bg-white rounded-xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <h2 className="text-sm font-semibold text-slate-700">Recent Leads</h2>
            <a href="/leads" className="text-xs text-blue-600 hover:underline">View all</a>
          </div>
          <div className="divide-y divide-slate-50">
            {leads.slice(0, 5).map(lead => (
              <div key={lead.id} className="flex items-center justify-between px-5 py-3">
                <div>
                  <p className="text-sm font-medium text-slate-800">{lead.name}</p>
                  <p className="text-xs text-slate-400">{lead.source} · {fmt(lead.budget)}</p>
                </div>
                <Badge label={lead.status} />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <h2 className="text-sm font-semibold text-slate-700">Recent Activities</h2>
            <a href="/activities" className="text-xs text-blue-600 hover:underline">View all</a>
          </div>
          <div className="divide-y divide-slate-50">
            {activities.map(act => (
              <div key={act.id} className="flex items-start gap-3 px-5 py-3">
                <Badge label={act.type} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-800 truncate">{act.description}</p>
                  <p className="text-xs text-slate-400">{act.clientName} · {act.agentName} · {act.date}</p>
                </div>
                {act.followUpDate && (
                  <div className="flex items-center gap-1 text-xs text-orange-500 whitespace-nowrap">
                    <Clock className="w-3 h-3" />
                    {act.followUpDate}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Agent Performance Bar */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
        <h2 className="text-sm font-semibold text-slate-700 mb-4">Agent Performance</h2>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={agents.filter(a => a.role !== 'Admin')}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip />
            <Legend />
            <Bar dataKey="leadsAssigned" fill="#3b82f6" name="Leads" radius={[4, 4, 0, 0]} />
            <Bar dataKey="dealsClosed" fill="#10b981" name="Deals Closed" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Layout>
  );
}
