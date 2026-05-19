'use client';
import { useState } from 'react';
import Layout from '@/components/Layout';
import Badge from '@/components/Badge';
import { properties as initialProperties, agents } from '@/lib/data';
import { Property, PropertyStatus, PropertyType } from '@/lib/types';
import { Plus, Search, MapPin, Bed, Bath, Maximize2, X } from 'lucide-react';

const fmt = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)}Cr` : `₹${(n / 100000).toFixed(1)}L`;
const typeOptions: PropertyType[] = ['Residential', 'Commercial', 'Plot', 'Villa'];
const statusOptions: PropertyStatus[] = ['Available', 'Sold', 'Rented', 'Under Negotiation'];

export default function PropertiesPage() {
  const [properties, setProperties] = useState<Property[]>(initialProperties);
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState<Partial<Property>>({ type: 'Residential', status: 'Available' });

  const filtered = properties.filter(p =>
    (filterType === 'All' || p.type === filterType) &&
    (filterStatus === 'All' || p.status === filterStatus) &&
    (p.title.toLowerCase().includes(search.toLowerCase()) || p.location.toLowerCase().includes(search.toLowerCase()))
  );

  const handleAdd = () => {
    if (!form.title || !form.location) return;
    const newProp: Property = {
      id: `p${Date.now()}`,
      title: form.title!,
      type: form.type as PropertyType || 'Residential',
      status: form.status as PropertyStatus || 'Available',
      location: form.location!,
      price: form.price || 0,
      size: form.size || 0,
      bedrooms: form.bedrooms,
      bathrooms: form.bathrooms,
      amenities: [],
      agentId: form.agentId || 'a1',
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400',
      createdAt: new Date().toISOString().split('T')[0],
    };
    setProperties(prev => [newProp, ...prev]);
    setShowModal(false);
    setForm({ type: 'Residential', status: 'Available' });
  };

  return (
    <Layout title="Property Management">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="flex-1 flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-3 py-2.5">
          <Search className="w-4 h-4 text-slate-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search properties..." className="flex-1 text-sm outline-none text-slate-700" />
        </div>
        <select value={filterType} onChange={e => setFilterType(e.target.value)} className="bg-white border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-700 outline-none">
          <option value="All">All Types</option>
          {typeOptions.map(t => <option key={t}>{t}</option>)}
        </select>
        <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="bg-white border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-700 outline-none">
          <option value="All">All Status</option>
          {statusOptions.map(s => <option key={s}>{s}</option>)}
        </select>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-colors">
          <Plus className="w-4 h-4" /> Add Property
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(prop => {
          const agent = agents.find(a => a.id === prop.agentId);
          return (
            <div key={prop.id} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-shadow">
              <div className="relative h-44 bg-slate-100">
                <img
                  src={prop.image}
                  alt={prop.title}
                  className="w-full h-full object-cover"
                  onError={e => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400'; }}
                />
                <div className="absolute top-3 left-3 flex gap-2">
                  <Badge label={prop.type} />
                  <Badge label={prop.status} />
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-slate-800 mb-1">{prop.title}</h3>
                <div className="flex items-center gap-1 text-xs text-slate-500 mb-3">
                  <MapPin className="w-3 h-3" />{prop.location}
                </div>
                <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
                  <div className="flex items-center gap-1"><Maximize2 className="w-3 h-3" />{prop.size} sqft</div>
                  {prop.bedrooms && <div className="flex items-center gap-1"><Bed className="w-3 h-3" />{prop.bedrooms} BHK</div>}
                  {prop.bathrooms && <div className="flex items-center gap-1"><Bath className="w-3 h-3" />{prop.bathrooms} Bath</div>}
                </div>
                <div className="flex flex-wrap gap-1 mb-3">
                  {prop.amenities.slice(0, 3).map(a => (
                    <span key={a} className="text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">{a}</span>
                  ))}
                  {prop.amenities.length > 3 && (
                    <span className="text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">+{prop.amenities.length - 3}</span>
                  )}
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                  <p className="text-lg font-bold text-blue-600">{fmt(prop.price)}</p>
                  <div className="flex items-center gap-1.5">
                    <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-bold">{agent?.avatar?.charAt(0)}</div>
                    <span className="text-xs text-slate-500">{agent?.name}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="col-span-3 text-center py-16 text-slate-400 text-sm">No properties found</div>
        )}
      </div>

      {/* Add Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h2 className="font-bold text-slate-800">Add New Property</h2>
              <button onClick={() => setShowModal(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <div className="px-6 py-4 grid grid-cols-2 gap-4 max-h-[70vh] overflow-y-auto">
              <div className="col-span-2">
                <label className="text-xs font-medium text-slate-500 mb-1 block">Property Title *</label>
                <input value={form.title || ''} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300" placeholder="e.g. Luxury Villa - Sector 57" />
              </div>
              <div className="col-span-2">
                <label className="text-xs font-medium text-slate-500 mb-1 block">Location *</label>
                <input value={form.location || ''} onChange={e => setForm(f => ({ ...f, location: e.target.value }))} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300" placeholder="Gurgaon, Haryana" />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Type</label>
                <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value as PropertyType }))} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none">
                  {typeOptions.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Status</label>
                <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value as PropertyStatus }))} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none">
                  {statusOptions.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Price (₹)</label>
                <input type="number" value={form.price || ''} onChange={e => setForm(f => ({ ...f, price: +e.target.value }))} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300" placeholder="5000000" />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Size (sqft)</label>
                <input type="number" value={form.size || ''} onChange={e => setForm(f => ({ ...f, size: +e.target.value }))} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300" placeholder="1200" />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Bedrooms</label>
                <input type="number" value={form.bedrooms || ''} onChange={e => setForm(f => ({ ...f, bedrooms: +e.target.value }))} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300" />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Bathrooms</label>
                <input type="number" value={form.bathrooms || ''} onChange={e => setForm(f => ({ ...f, bathrooms: +e.target.value }))} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300" />
              </div>
              <div className="col-span-2">
                <label className="text-xs font-medium text-slate-500 mb-1 block">Assign Agent</label>
                <select value={form.agentId || 'a1'} onChange={e => setForm(f => ({ ...f, agentId: e.target.value }))} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none">
                  {agents.filter(a => a.role !== 'Admin').map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                </select>
              </div>
            </div>
            <div className="flex gap-3 px-6 py-4 border-t border-slate-100">
              <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50">Cancel</button>
              <button onClick={handleAdd} className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium">Add Property</button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
