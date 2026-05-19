const colorMap: Record<string, string> = {
  New: 'bg-blue-100 text-blue-700',
  Contacted: 'bg-yellow-100 text-yellow-700',
  Qualified: 'bg-purple-100 text-purple-700',
  Closed: 'bg-emerald-100 text-emerald-700',
  Lost: 'bg-red-100 text-red-700',
  Available: 'bg-emerald-100 text-emerald-700',
  Sold: 'bg-slate-100 text-slate-600',
  Rented: 'bg-blue-100 text-blue-700',
  'Under Negotiation': 'bg-orange-100 text-orange-700',
  Inquiry: 'bg-blue-100 text-blue-700',
  Negotiation: 'bg-yellow-100 text-yellow-700',
  Agreement: 'bg-purple-100 text-purple-700',
  Admin: 'bg-red-100 text-red-700',
  Manager: 'bg-purple-100 text-purple-700',
  Agent: 'bg-blue-100 text-blue-700',
  Buyer: 'bg-emerald-100 text-emerald-700',
  Seller: 'bg-orange-100 text-orange-700',
  Renter: 'bg-blue-100 text-blue-700',
  Residential: 'bg-emerald-100 text-emerald-700',
  Commercial: 'bg-purple-100 text-purple-700',
  Plot: 'bg-yellow-100 text-yellow-700',
  Villa: 'bg-pink-100 text-pink-700',
  Call: 'bg-blue-100 text-blue-700',
  Email: 'bg-purple-100 text-purple-700',
  SMS: 'bg-yellow-100 text-yellow-700',
  Meeting: 'bg-emerald-100 text-emerald-700',
  Note: 'bg-slate-100 text-slate-600',
};

export default function Badge({ label }: { label: string }) {
  const cls = colorMap[label] ?? 'bg-slate-100 text-slate-600';
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${cls}`}>
      {label}
    </span>
  );
}
