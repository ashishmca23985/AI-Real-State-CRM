'use client';
import Layout from '@/components/Layout';
import { Building, Bell, Shield, Users, Globe } from 'lucide-react';

export default function SettingsPage() {
  return (
    <Layout title="Settings">
      <div className="max-w-3xl space-y-6">
        {/* Company */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <Building className="w-4 h-4 text-blue-600" />
            </div>
            <h2 className="font-semibold text-slate-800">Company Information</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: 'Company Name', value: 'RealEstate CRM Pro', placeholder: '' },
              { label: 'GST Number', value: '', placeholder: '27ABCDE1234F1Z5' },
              { label: 'Address', value: 'Gurgaon, Haryana', placeholder: '' },
              { label: 'Contact Email', value: 'admin@recrm.in', placeholder: '' },
            ].map(field => (
              <div key={field.label}>
                <label className="text-xs font-medium text-slate-500 mb-1 block">{field.label}</label>
                <input defaultValue={field.value} placeholder={field.placeholder} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300" />
              </div>
            ))}
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
              <Bell className="w-4 h-4 text-purple-600" />
            </div>
            <h2 className="font-semibold text-slate-800">Notifications</h2>
          </div>
          <div className="space-y-4">
            {[
              { label: 'New Lead Assigned', desc: 'Get notified when a lead is assigned to you' },
              { label: 'Deal Stage Change', desc: 'Alert when a deal moves to next stage' },
              { label: 'Follow-up Reminder', desc: 'Daily reminder for pending follow-ups' },
              { label: 'Monthly Report', desc: 'Receive monthly performance summary' },
            ].map(item => (
              <div key={item.label} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-700">{item.label}</p>
                  <p className="text-xs text-slate-400">{item.desc}</p>
                </div>
                <button className="w-11 h-6 bg-blue-500 rounded-full relative transition-colors">
                  <span className="w-4 h-4 bg-white rounded-full absolute right-1 top-1 shadow-sm" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Security */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
              <Shield className="w-4 h-4 text-emerald-600" />
            </div>
            <h2 className="font-semibold text-slate-800">Security & Access</h2>
          </div>
          <div className="space-y-3">
            {[
              { label: 'Two-Factor Authentication', status: 'Enabled', color: 'text-emerald-600' },
              { label: 'Data Encryption', status: 'Active', color: 'text-emerald-600' },
              { label: 'Role-based Access Control', status: 'Configured', color: 'text-blue-600' },
              { label: 'Automated Backups', status: 'Daily', color: 'text-blue-600' },
            ].map(item => (
              <div key={item.label} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                <p className="text-sm text-slate-700">{item.label}</p>
                <span className={`text-xs font-medium ${item.color}`}>{item.status}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-3">
          <button className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors">Save Changes</button>
          <button className="px-6 py-2.5 border border-slate-200 text-slate-600 rounded-lg text-sm hover:bg-slate-50 transition-colors">Reset</button>
        </div>
      </div>
    </Layout>
  );
}
