'use client';
import { useState } from 'react';
import Layout from '@/components/Layout';
import Badge from '@/components/Badge';
import { clients as initialClients, properties } from '@/lib/data';
import { Client, ClientType } from '@/lib/types';
import { Plus, Search, Phone, Mail, Home, X } from 'lucide-react';

const typeOptions: ClientType[] = ['Buyer', 'Seller', 'Renter'];

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>(initialClients);
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState<Partial<Client>>({ type: 'Buyer' });

  const filtered = clients.filter(c =>
    (filterType === 'All' || c.type === filterType) &&
    (c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase()))
  );

  const handleAdd = () => {
    if (!form.name || !form.phone) return;
    const newClient: Client = {
      id: `c${Date.now()}`,
      name: form.name!,
      phone: form.phone!,
      email: form.email || '',
      type: form.type as ClientType || 'Buyer',
      preferences: form.preferences || '',
      visitedProperties: [],
      createdAt: new Date().toISOString().split('T')[0],
    };
    setClients(prev => [newClient, ...prev]);
    setShowModal(false);
    setForm({ type: 'Buyer' });
  };

  return (
    <Layout title="Client Management">
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="flex-1 flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-3 py-2.5">
          <Search className="w-4 h-4 text-slate-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search clients..." className="flex-1 text-sm outline-none text-slate-700" />
        </div>
        <select value={filterType} onChange={e => setFilterType(e.target.value)} className="bg-white border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-700 outline-none">
          <option value="All">All Types</option>
          {typeOptions.map(t => <option key={t}>{t}</option>)}
        </select>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium">
          <Plus className="w-4 h-4" /> Add Client
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(client => {
          const visited = properties.filter(p => client.visitedProperties.includes(p.id));
          return (
            <div key={client.id} className="bg-white rounded-xl shadow-sm border border-slate-100 p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold text-lg">
                    {client.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">{client.name}</p>
                    <p className="text-xs text-slate-400">Since {client.createdAt}</p>
                  </div>
                </div>
                <Badge label={client.type} />
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Phone className="w-4 h-4 text-slate-400" />{client.phone}
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Mail className="w-4 h-4 text-slate-400" />{client.email || '—'}
                </div>
              </div>

              {client.preferences && (
                <div className="bg-slate-50 rounded-lg p-3 mb-4">
                  <p className="text-xs text-slate-500 font-medium mb-1">Preferences</p>
                  <p className="text-sm text-slate-700">{client.preferences}</p>
                </div>
              )}

              {visited.length > 0 && (
                <div>
                  <p className="text-xs font-medium text-slate-500 mb-2 flex items-center gap-1">
                    <Home className="w-3 h-3" /> Visited Properties ({visited.length})
                  </p>
                  <div className="space-y-1">
                    {visited.map(p => (
                      <div key={p.id} className="text-xs text-slate-600 bg-blue-50 px-2 py-1 rounded">{p.title}</div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="col-span-3 text-center py-16 text-slate-400 text-sm">No clients found</div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h2 className="font-bold text-slate-800">Add New Client</h2>
              <button onClick={() => setShowModal(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <div className="px-6 py-4 space-y-4">
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Full Name *</label>
                <input value={form.name || ''} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1 block">Phone *</label>
                  <input value={form.phone || ''} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300" />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1 block">Type</label>
                  <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value as ClientType }))} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none">
                    {typeOptions.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Email</label>
                <input value={form.email || ''} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300" />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Preferences</label>
                <textarea value={form.preferences || ''} onChange={e => setForm(f => ({ ...f, preferences: e.target.value }))} rows={3} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300 resize-none" />
              </div>
            </div>
            <div className="flex gap-3 px-6 py-4 border-t border-slate-100">
              <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50">Cancel</button>
              <button onClick={handleAdd} className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium">Add Client</button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
