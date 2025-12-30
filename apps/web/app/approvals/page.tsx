import AppShell from '../../components/AppShell';

const approvals = [
  { doc: 'Estimate EST-1002', requester: 'Asha', amount: '$2,150', status: 'Pending' },
  { doc: 'Job Plan JP-301', requester: 'Ravi', amount: '$6,200', status: 'Pending' }
];

export default function ApprovalsPage() {
  return (
    <AppShell title="Approval Inbox">
      <div className="bg-white border border-slate-200 rounded-lg p-4">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-slate-500">
              <th className="py-2">Document</th>
              <th>Requester</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {approvals.map((approval) => (
              <tr key={approval.doc} className="border-t">
                <td className="py-2 font-medium">{approval.doc}</td>
                <td>{approval.requester}</td>
                <td>{approval.amount}</td>
                <td>{approval.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
