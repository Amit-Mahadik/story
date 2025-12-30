export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow">
        <h1 className="text-2xl font-semibold mb-2">PrintOps Login</h1>
        <p className="text-sm text-slate-500 mb-6">Sign in with your PrintOps account.</p>
        <form className="space-y-4">
          <div>
            <label className="text-sm font-medium">Email</label>
            <input className="mt-1 w-full rounded border border-slate-200 px-3 py-2" placeholder="you@printops.com" />
          </div>
          <div>
            <label className="text-sm font-medium">Password</label>
            <input type="password" className="mt-1 w-full rounded border border-slate-200 px-3 py-2" placeholder="••••••••" />
          </div>
          <button className="w-full rounded bg-slate-900 text-white py-2">Sign in</button>
        </form>
      </div>
    </div>
  );
}
