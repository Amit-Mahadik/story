import AppShell from '../../../components/AppShell';

const tabs = ['Overview', 'Specs', 'Estimate', 'Plan', 'Schedule', 'Shopfloor', 'Materials', 'Outsource', 'Delivery', 'Invoice', 'Notes', 'History'];

export default function JobPage() {
  return (
    <AppShell title="Job Workspace">
      <div className="bg-white border border-slate-200 rounded-lg p-4">
        <div className="flex flex-wrap gap-2 mb-4">
          {tabs.map((tab) => (
            <span key={tab} className="text-xs font-medium px-2 py-1 rounded bg-slate-100 text-slate-600">
              {tab}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border border-slate-200 rounded p-3">
            <h3 className="font-semibold">Job Overview</h3>
            <p className="text-sm text-slate-500 mt-2">Approved job specs and cost summary.</p>
          </div>
          <div className="border border-slate-200 rounded p-3">
            <h3 className="font-semibold">Production Plan</h3>
            <p className="text-sm text-slate-500 mt-2">Plan versions, BOM, and job card outputs.</p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
