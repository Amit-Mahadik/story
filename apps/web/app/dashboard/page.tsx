import AppShell from '../../components/AppShell';

const cards = [
  { title: 'Open Enquiries', value: '12' },
  { title: 'Estimates Pending', value: '5' },
  { title: 'Jobs in Production', value: '3' },
  { title: 'Approvals Needed', value: '2' }
];

export default function DashboardPage() {
  return (
    <AppShell title="Dashboard">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => (
          <div key={card.title} className="bg-white border border-slate-200 rounded-lg p-4">
            <p className="text-sm text-slate-500">{card.title}</p>
            <p className="text-2xl font-semibold mt-2">{card.value}</p>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
