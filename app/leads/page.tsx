'use client';
import { useState } from 'react';
import Layout from '@/components/Layout';
import Badge from '@/components/Badge';
import { leads as initialLeads, agents } from '@/lib/data';
import { Lead, LeadStatus, LeadSource } from '@/lib/types';
import { Plus, Search, Filter, Phone, Mail, Calendar, X } from 'lucide-react';

const fmt = (n: number) => n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString()}`;
const statusOptions: LeadStatus[] = ['New', 'Contacted', 'Qualified', 'Closed', 'Lost'];
const sourceOptions: LeadSource[] = ['Website', 'Ads', 'Call', 'Referral', 'Walk-in'];

const statusColors: Record<LeadStatus, string> = {
  New: 'bg-blue-50 border-blue-200',
  Contacted: 'bg-yellow-50 border-yellow-200',
  Qualified: 'bg-purple-50 border-purple-200',
  Closed: 'bg-emerald-50 border-emerald-200',
  Lost: 'bg-red-50 border-red-200',
};

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState<Partial<Lead>>({ status: 'New', source: 'Website' });

  const filtered = leads.filter(l =>
    (filterStatus === 'All' || l.status === filterStatus) &&
    (l.name.toLowerCase().includes(search.toLowerCase()) ||
     l.email.toLowerCase().includes(search.toLowerCase()) ||
     l.phone.includes(search))
  );

  const handleAdd = () => {
    if (!form.name || !form.phone) return;
    const newLead: Lead = {
      id: `l${Date.now()}`,
      name: form.name!,
      phone: form.phone!,
      email: form.email || '',
      budget: form.budget || 0,
      source: form.source as LeadSource || 'Website',
      status: form.status as LeadStatus || 'New',
      agentId: form.agentId || 'a1',
      preferences: form.preferences || '',
      createdAt: new Date().toISOString().split('T')[0],
      followUpDate: form.followUpDate || '',
    };
    setLeads(prev => [newLead, ...prev]);
    setShowModal(false);
    setForm({ status: 'New', source: 'Website' });
  };

  const updateStatus = (id: string, status: LeadStatus) => {
    setLeads(prev => prev.map(l => l.id === id ? { ...l, status } : l));
  };

  const counts = statusOptions.reduce((acc, s) => {
    acc[s] = leads.filter(l => l.status === s).length;
    return acc;
  }, {} as Record<string, number>);

  return (
    <Layout title="Lead Management">
      {/* Status summary strip */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
        {statusOptions.map(s => (
          <button
            key={s}
            onClick={() => setFilterStatus(filterStatus === s ? 'All' : s)}
            className={`rounded-xl border p-3 text-left transition-all ${statusColors[s]} ${filterStatus === s ? 'ring-2 ring-blue-400' : ''}`}
          >
            <p className="text-lg font-bold text-slate-800">{counts[s]}</p>
            <p className="text-xs text-slate-500 mt-0.5">{s}</p>
          </button>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="flex-1 flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-3 py-2.5">
          <Search className="w-4 h-4 text-slate-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search leads..." className="flex-1 text-sm outline-none text-slate-700" />
        </div>
        <select
          value={filterStatus}
          onChange={e => setFilterStatus(e.target.value)}
          className="bg-white border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-700 outline-none"
        >
          <option value="All">All Status</option>
          {statusOptions.map(s => <option key={s}>{s}</option>)}
        </select>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-colors">
          <Plus className="w-4 h-4" /> Add Lead
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Lead</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide hidden md:table-cell">Contact</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Budget</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide hidden lg:table-cell">Source</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Status</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide hidden lg:table-cell">Follow-up</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide hidden md:table-cell">Agent</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map(lead => {
                const agent = agents.find(a => a.id === lead.agentId);
                return (
                  <tr key={lead.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-5 py-4">
                      <p className="font-medium text-slate-800">{lead.name}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{lead.preferences}</p>
                    </td>
                    <td className="px-5 py-4 hidden md:table-cell">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-1.5 text-xs text-slate-500"><Phone className="w-3 h-3" />{lead.phone}</div>
                        <div className="flex items-center gap-1.5 text-xs text-slate-500"><Mail className="w-3 h-3" />{lead.email}</div>
                      </div>
                    </td>
                    <td className="px-5 py-4 font-medium text-slate-700">{fmt(lead.budget)}</td>
                    <td className="px-5 py-4 hidden lg:table-cell"><Badge label={lead.source} /></td>
                    <td className="px-5 py-4">
                      <select
                        value={lead.status}
                        onChange={e => updateStatus(lead.id, e.target.value as LeadStatus)}
                        className="text-xs border border-slate-200 rounded-lg px-2 py-1 outline-none bg-white"
                      >
                        {statusOptions.map(s => <option key={s}>{s}</option>)}
                      </select>
                    </td>
                    <td className="px-5 py-4 hidden lg:table-cell">
                      {lead.followUpDate && (
                        <div className="flex items-center gap-1.5 text-xs text-orange-500">
                          <Calendar className="w-3 h-3" />{lead.followUpDate}
                        </div>
                      )}
                    </td>
                    <td className="px-5 py-4 hidden md:table-cell">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-bold">{agent?.avatar}</div>
                        <span className="text-xs text-slate-600">{agent?.name}</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="text-center py-12 text-slate-400 text-sm">No leads found</div>
          )}
        </div>
      </div>

      {/* Add Lead Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h2 className="font-bold text-slate-800">Add New Lead</h2>
              <button onClick={() => setShowModal(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <div className="px-6 py-4 grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="text-xs font-medium text-slate-500 mb-1 block">Full Name *</label>
                <input value={form.name || ''} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300" placeholder="e.g. Rahul Sharma" />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Phone *</label>
                <input value={form.phone || ''} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300" placeholder="98XXXXXXXX" />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Email</label>
                <input value={form.email || ''} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300" placeholder="email@example.com" />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Budget (₹)</label>
                <input type="number" value={form.budget || ''} onChange={e => setForm(f => ({ ...f, budget: +e.target.value }))} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300" placeholder="5000000" />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Source</label>
                <select value={form.source} onChange={e => setForm(f => ({ ...f, source: e.target.value as LeadSource }))} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none">
                  {sourceOptions.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Assign Agent</label>
                <select value={form.agentId || 'a1'} onChange={e => setForm(f => ({ ...f, agentId: e.target.value }))} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none">
                  {agents.filter(a => a.role !== 'Admin').map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Follow-up Date</label>
                <input type="date" value={form.followUpDate || ''} onChange={e => setForm(f => ({ ...f, followUpDate: e.target.value }))} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300" />
              </div>
              <div className="col-span-2">
                <label className="text-xs font-medium text-slate-500 mb-1 block">Preferences</label>
                <input value={form.preferences || ''} onChange={e => setForm(f => ({ ...f, preferences: e.target.value }))} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300" placeholder="3BHK, Gurgaon, ready to move" />
              </div>
            </div>
            <div className="flex gap-3 px-6 py-4 border-t border-slate-100">
              <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50">Cancel</button>
              <button onClick={handleAdd} className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium">Add Lead</button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
