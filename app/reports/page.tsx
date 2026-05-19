'use client';
import Layout from '@/components/Layout';
import { leads, deals, agents, properties, monthlyData } from '@/lib/data';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';

const fmt = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(1)}Cr` : `₹${(n / 100000).toFixed(1)}L`;

const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'];

const leadStatusData = ['New', 'Contacted', 'Qualified', 'Closed', 'Lost'].map(s => ({
  name: s,
  value: leads.filter(l => l.status === s).length,
}));

const agentPerf = agents.filter(a => a.role !== 'Admin').map(a => ({
  name: a.name.split(' ')[0],
  leads: a.leadsAssigned,
  deals: a.dealsClosed,
  revenue: a.revenue / 100000,
}));

const revenueData = monthlyData.map(m => ({ ...m, revenue: m.revenue / 100000 }));

export default function ReportsPage() {
  const totalRevenue = deals.filter(d => d.stage === 'Closed').reduce((s, d) => s + d.value, 0);
  const closedDeals = deals.filter(d => d.stage === 'Closed').length;
  const convRate = ((leads.filter(l => l.status === 'Closed').length / leads.length) * 100).toFixed(0);
  const avgDealValue = closedDeals ? totalRevenue / closedDeals : 0;

  return (
    <Layout title="Reports & Analytics">
      {/* KPIs */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Revenue', value: fmt(totalRevenue), sub: 'From closed deals', color: 'text-emerald-600' },
          { label: 'Deals Closed', value: closedDeals, sub: `of ${deals.length} total`, color: 'text-blue-600' },
          { label: 'Lead Conversion', value: `${convRate}%`, sub: `${leads.filter(l=>l.status==='Closed').length} of ${leads.length}`, color: 'text-purple-600' },
          { label: 'Avg Deal Value', value: fmt(avgDealValue), sub: 'Per closed deal', color: 'text-orange-600' },
        ].map(item => (
          <div key={item.label} className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
            <p className="text-xs text-slate-500 mb-2">{item.label}</p>
            <p className={`text-2xl font-bold ${item.color}`}>{item.value}</p>
            <p className="text-xs text-slate-400 mt-1">{item.sub}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        {/* Revenue Trend */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <h2 className="text-sm font-semibold text-slate-700 mb-4">Monthly Revenue (₹ Lakhs)</h2>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip formatter={(v) => [`₹${v}L`, 'Revenue']} />
              <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2.5} dot={{ fill: '#3b82f6', r: 4 }} name="Revenue" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Lead Status Breakdown */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <h2 className="text-sm font-semibold text-slate-700 mb-4">Lead Status Breakdown</h2>
          <div className="flex items-center gap-4">
            <ResponsiveContainer width="50%" height={200}>
              <PieChart>
                <Pie data={leadStatusData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, value }) => `${name}: ${value}`} labelLine={false}>
                  {leadStatusData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2">
              {leadStatusData.map((item, i) => (
                <div key={item.name} className="flex items-center gap-2 text-xs">
                  <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: COLORS[i] }} />
                  <span className="text-slate-600">{item.name}</span>
                  <span className="font-bold text-slate-800 ml-auto pl-4">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Agent Performance */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <h2 className="text-sm font-semibold text-slate-700 mb-4">Agent Leads vs Deals</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={agentPerf}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="leads" fill="#3b82f6" name="Leads" radius={[4, 4, 0, 0]} />
              <Bar dataKey="deals" fill="#10b981" name="Deals" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Agent Revenue */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <h2 className="text-sm font-semibold text-slate-700 mb-4">Agent Revenue (₹ Lakhs)</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={agentPerf} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis type="number" tick={{ fontSize: 12 }} />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 12 }} width={70} />
              <Tooltip formatter={(v) => [`₹${v}L`, 'Revenue']} />
              <Bar dataKey="revenue" fill="#8b5cf6" name="Revenue (₹L)" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Property Type Summary */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
        <h2 className="text-sm font-semibold text-slate-700 mb-4">Property Inventory Summary</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {['Available', 'Sold', 'Rented', 'Under Negotiation'].map(status => {
            const count = properties.filter(p => p.status === status).length;
            const pct = ((count / properties.length) * 100).toFixed(0);
            return (
              <div key={status} className="text-center">
                <div className="text-2xl font-bold text-slate-800">{count}</div>
                <div className="text-xs text-slate-500 mt-1">{status}</div>
                <div className="h-1.5 bg-slate-100 rounded-full mt-2 overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: `${pct}%` }} />
                </div>
                <div className="text-xs text-slate-400 mt-1">{pct}%</div>
              </div>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}
