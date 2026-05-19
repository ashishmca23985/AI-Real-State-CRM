'use client';
import { useState } from 'react';
import Layout from '@/components/Layout';
import Badge from '@/components/Badge';
import { activities as initialActivities, agents } from '@/lib/data';
import { Activity } from '@/lib/types';
import { Plus, Clock, X, Phone, Mail, MessageSquare, Users, FileText, Calendar } from 'lucide-react';

const typeIcons: Record<string, React.ReactNode> = {
  Call: <Phone className="w-4 h-4" />,
  Email: <Mail className="w-4 h-4" />,
  SMS: <MessageSquare className="w-4 h-4" />,
  Meeting: <Users className="w-4 h-4" />,
  Note: <FileText className="w-4 h-4" />,
};

const typeBg: Record<string, string> = {
  Call: 'bg-blue-100 text-blue-600',
  Email: 'bg-purple-100 text-purple-600',
  SMS: 'bg-yellow-100 text-yellow-600',
  Meeting: 'bg-emerald-100 text-emerald-600',
  Note: 'bg-slate-100 text-slate-500',
};

const activityTypes = ['Call', 'Email', 'SMS', 'Meeting', 'Note'];

export default function ActivitiesPage() {
  const [activities, setActivities] = useState<Activity[]>(initialActivities);
  const [filter, setFilter] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState<Partial<Activity> & { agentId?: string }>({ type: 'Call' });

  const filtered = activities.filter(a => filter === 'All' || a.type === filter);

  const handleAdd = () => {
    if (!form.description || !form.clientName) return;
    const agent = agents.find(a => a.id === form.agentId) || agents[0];
    const newAct: Activity = {
      id: `act${Date.now()}`,
      type: form.type as Activity['type'] || 'Call',
      description: form.description!,
      clientName: form.clientName!,
      agentName: agent.name,
      date: new Date().toISOString().split('T')[0],
      followUpDate: form.followUpDate,
    };
    setActivities(prev => [newAct, ...prev]);
    setShowModal(false);
    setForm({ type: 'Call' });
  };

  const today = new Date().toISOString().split('T')[0];
  const pendingFollowUps = activities.filter(a => a.followUpDate && a.followUpDate >= today);

  return (
    <Layout title="Activities & Follow-ups">
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {activityTypes.map(type => {
          const count = activities.filter(a => a.type === type).length;
          return (
            <div key={type} className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-2 ${typeBg[type]}`}>
                {typeIcons[type]}
              </div>
              <p className="text-xl font-bold text-slate-800">{count}</p>
              <p className="text-xs text-slate-500">{type}s</p>
            </div>
          );
        })}
      </div>

      {/* Pending Follow-ups Banner */}
      {pendingFollowUps.length > 0 && (
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 mb-6">
          <p className="text-sm font-semibold text-orange-700 flex items-center gap-2 mb-2">
            <Clock className="w-4 h-4" /> {pendingFollowUps.length} Pending Follow-ups
          </p>
          <div className="flex flex-wrap gap-2">
            {pendingFollowUps.map(a => (
              <div key={a.id} className="bg-white rounded-lg px-3 py-1.5 text-xs border border-orange-100">
                <span className="font-medium text-slate-700">{a.clientName}</span>
                <span className="text-orange-500 ml-1.5">→ {a.followUpDate}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Toolbar */}
      <div className="flex flex-wrap gap-2 mb-4 items-center justify-between">
        <div className="flex gap-2 flex-wrap">
          {['All', ...activityTypes].map(t => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${filter === t ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}
            >
              {t}
            </button>
          ))}
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium">
          <Plus className="w-4 h-4" /> Log Activity
        </button>
      </div>

      {/* Timeline */}
      <div className="space-y-3">
        {filtered.map(act => (
          <div key={act.id} className="bg-white rounded-xl shadow-sm border border-slate-100 p-4 flex gap-4">
            <div className={`w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center ${typeBg[act.type]}`}>
              {typeIcons[act.type]}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2 mb-1">
                <p className="text-sm font-medium text-slate-800">{act.description}</p>
                <Badge label={act.type} />
              </div>
              <div className="flex flex-wrap gap-3 text-xs text-slate-400">
                <span>Client: <span className="text-slate-600 font-medium">{act.clientName}</span></span>
                <span>Agent: <span className="text-slate-600 font-medium">{act.agentName}</span></span>
                <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{act.date}</span>
                {act.followUpDate && (
                  <span className="flex items-center gap-1 text-orange-500 font-medium">
                    <Clock className="w-3 h-3" />Follow-up: {act.followUpDate}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-12 text-slate-400 text-sm">No activities found</div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h2 className="font-bold text-slate-800">Log Activity</h2>
              <button onClick={() => setShowModal(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <div className="px-6 py-4 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1 block">Activity Type</label>
                  <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value as Activity['type'] }))} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none">
                    {activityTypes.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1 block">Client Name *</label>
                  <input value={form.clientName || ''} onChange={e => setForm(f => ({ ...f, clientName: e.target.value }))} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300" />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Agent</label>
                <select value={form.agentId || 'a1'} onChange={e => setForm(f => ({ ...f, agentId: e.target.value }))} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none">
                  {agents.filter(a => a.role !== 'Admin').map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Description *</label>
                <textarea value={form.description || ''} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} rows={3} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300 resize-none" />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Follow-up Date</label>
                <input type="date" value={form.followUpDate || ''} onChange={e => setForm(f => ({ ...f, followUpDate: e.target.value }))} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300" />
              </div>
            </div>
            <div className="flex gap-3 px-6 py-4 border-t border-slate-100">
              <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50">Cancel</button>
              <button onClick={handleAdd} className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium">Log Activity</button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
