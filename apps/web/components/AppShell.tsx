import Link from 'next/link';

const nav = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/enquiries', label: 'Enquiries' },
  { href: '/estimates', label: 'Estimate Queue' },
  { href: '/approvals', label: 'Approval Inbox' }
];

export default function AppShell({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-white border-r border-slate-200 p-6">
        <div className="text-xl font-semibold">PrintOps</div>
        <nav className="mt-8 space-y-2">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="block rounded px-3 py-2 text-sm text-slate-600 hover:bg-slate-100">
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-semibold mb-6">{title}</h1>
        {children}
      </main>
    </div>
  );
}
