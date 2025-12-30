import AppShell from '../../components/AppShell';

const estimates = [
  { number: 'EST-1001', enquiry: 'ENQ-001', total: '$5,420', status: 'Draft' },
  { number: 'EST-1002', enquiry: 'ENQ-002', total: '$2,150', status: 'Submitted' }
];

export default function EstimatesPage() {
  return (
    <AppShell title="Estimate Queue">
      <div className="bg-white border border-slate-200 rounded-lg p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Estimates</h2>
          <button className="rounded bg-slate-900 text-white px-3 py-2 text-sm">Create Estimate</button>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-slate-500">
              <th className="py-2">Estimate</th>
              <th>Enquiry</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {estimates.map((estimate) => (
              <tr key={estimate.number} className="border-t">
                <td className="py-2 font-medium">{estimate.number}</td>
                <td>{estimate.enquiry}</td>
                <td>{estimate.total}</td>
                <td>{estimate.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-6 bg-white border border-slate-200 rounded-lg p-4">
        <h2 className="text-lg font-semibold mb-2">Estimate Builder</h2>
        <p className="text-sm text-slate-500">Use costing profiles, allowances, and overrides to build estimates.</p>
        <div className="mt-4 grid gap-3 grid-cols-1 md:grid-cols-3">
          <div className="border border-slate-200 rounded p-3">
            <p className="text-xs text-slate-500">Costing Profile</p>
            <p className="font-medium">Standard v1</p>
          </div>
          <div className="border border-slate-200 rounded p-3">
            <p className="text-xs text-slate-500">Allowances</p>
            <p className="font-medium">Gripper + Wastage</p>
          </div>
          <div className="border border-slate-200 rounded p-3">
            <p className="text-xs text-slate-500">Overrides</p>
            <p className="font-medium">Requires permission</p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
