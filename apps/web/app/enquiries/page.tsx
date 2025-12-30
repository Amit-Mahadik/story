import AppShell from '../../components/AppShell';

const enquiries = [
  { number: 'ENQ-001', customer: 'Acme Packaging', status: 'Draft' },
  { number: 'ENQ-002', customer: 'Nova Print', status: 'Submitted' }
];

export default function EnquiriesPage() {
  return (
    <AppShell title="Enquiries">
      <div className="bg-white border border-slate-200 rounded-lg p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Recent Enquiries</h2>
          <button className="rounded bg-slate-900 text-white px-3 py-2 text-sm">Create Enquiry</button>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-slate-500">
              <th className="py-2">Number</th>
              <th>Customer</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {enquiries.map((enquiry) => (
              <tr key={enquiry.number} className="border-t">
                <td className="py-2 font-medium">{enquiry.number}</td>
                <td>{enquiry.customer}</td>
                <td>{enquiry.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-6 bg-white border border-slate-200 rounded-lg p-4">
        <h2 className="text-lg font-semibold mb-2">Variant Editor</h2>
        <p className="text-sm text-slate-500">Define quantity and spec variants inline for each enquiry item.</p>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="border border-slate-200 rounded p-3">
            <p className="font-medium">Carton Box</p>
            <p className="text-xs text-slate-500">Qty: 1000 · 300gsm · CMYK</p>
          </div>
          <div className="border border-slate-200 rounded p-3">
            <p className="font-medium">Sleeve</p>
            <p className="text-xs text-slate-500">Qty: 500 · 250gsm · Spot UV</p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
