import { useEffect, useRef, useState } from 'react';
import { api, installPlatform, type User } from './platform';

type Mode = 'login' | 'register' | 'recover';

export default function App() {
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [code, setCode] = useState<string | null>(null);
  useEffect(() => { api<{ user: User }>('/api/me').then(r => setUser(r.user)).catch(() => setUser(null)); }, []);
  if (user === undefined) return <div className="min-h-screen grid place-items-center font-display text-lg">Loading…</div>;
  if (code) return <RecoveryCode code={code} onDone={() => setCode(null)} />;
  if (!user) return <Auth onAuthed={(u, c) => { setUser(u); if (c) setCode(c); }} />;
  return <Game user={user} />;
}

function Auth({ onAuthed }: { onAuthed: (u: User, recoveryCode?: string) => void }) {
  const [mode, setMode] = useState<Mode>('login');
  const [f, setF] = useState({ name: '', email: '', password: '', code: '' });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr(''); setBusy(true);
    try {
      if (mode === 'login') { const r = await api<{ user: User }>('/api/auth/login', { method: 'POST', body: { email: f.email, password: f.password } }); onAuthed(r.user); }
      if (mode === 'register') { const r = await api<{ user: User; recoveryCode: string }>('/api/auth/register', { method: 'POST', body: { name: f.name, email: f.email, password: f.password } }); onAuthed(r.user, r.recoveryCode); }
      if (mode === 'recover') { const r = await api<{ recoveryCode: string }>('/api/auth/recover', { method: 'POST', body: { email: f.email, code: f.code, password: f.password } }); const me = await api<{ user: User }>('/api/me'); onAuthed(me.user, r.recoveryCode); }
    } catch (e) { setErr((e as Error).message); } finally { setBusy(false); }
  }
  const input = 'w-full rounded-lg border border-neutral-300 bg-white px-3 py-2.5 text-base';
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="bg-mint text-[#0a3a22] p-10 lg:p-16 flex flex-col justify-between gap-10">
        <div className="font-display font-bold text-xl flex items-center gap-2"><span className="inline-grid place-items-center w-8 h-8 rounded-md bg-ink text-mint text-sm">CL</span>CORP LIFE SIMULATOR</div>
        <div>
          <h1 className="font-display font-bold text-5xl leading-none m-0">Get hired. Do the job. Build a career.</h1>
          <p className="text-lg mt-5 max-w-lg">A realistic workplace simulator for Customer Care, IT Help Desk and Virtual Assistant careers, with work graded against real company policy.</p>
        </div>
        <p className="text-sm m-0">Your CV, progress and records are private to your account.</p>
      </div>
      <div className="p-10 lg:p-16 flex items-center">
        <form onSubmit={submit} className="w-full max-w-md space-y-4">
          <div className="flex gap-2">
            {(['login', 'register', 'recover'] as Mode[]).map(m => (
              <button type="button" key={m} onClick={() => { setMode(m); setErr(''); }} className={`rounded-full px-4 py-2 text-sm font-semibold border ${mode === m ? 'bg-ink text-white border-ink' : 'bg-transparent border-neutral-300'}`}>
                {m === 'login' ? 'Sign in' : m === 'register' ? 'Create account' : 'Recover account'}
              </button>))}
          </div>
          <h2 className="font-display text-3xl m-0">{mode === 'login' ? 'Welcome back' : mode === 'register' ? 'Create your account' : 'Recover your account'}</h2>
          {mode === 'register' && <label className="block"><span className="text-sm font-medium">Full name</span><input className={input} value={f.name} onChange={set('name')} autoComplete="name" required /></label>}
          <label className="block"><span className="text-sm font-medium">Email</span><input className={input} type="email" value={f.email} onChange={set('email')} autoComplete="email" required /></label>
          {mode === 'recover' && <label className="block"><span className="text-sm font-medium">Recovery code</span><input className={input + ' font-mono uppercase'} value={f.code} onChange={set('code')} placeholder="XXXX-XXXX-XXXX-XXXX" required /></label>}
          <label className="block"><span className="text-sm font-medium">{mode === 'recover' ? 'New password' : 'Password'}</span><input className={input} type="password" minLength={8} value={f.password} onChange={set('password')} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} required /></label>
          {err && <p className="text-red-700 font-semibold text-sm m-0">{err}</p>}
          <button disabled={busy} className="w-full rounded-lg bg-ink text-white font-semibold py-3 disabled:opacity-50">{busy ? 'Please wait…' : mode === 'login' ? 'Sign in' : mode === 'register' ? 'Create account' : 'Reset password'}</button>
        </form>
      </div>
    </div>
  );
}

function RecoveryCode({ code, onDone }: { code: string; onDone: () => void }) {
  return (
    <div className="min-h-screen grid place-items-center p-8 bg-neutral-100">
      <div className="max-w-md bg-white rounded-2xl p-8 shadow">
        <h2 className="font-display text-2xl m-0">Save your recovery code</h2>
        <p className="text-neutral-600">It's the only way to reset your password. It is shown once and stored only as a hash.</p>
        <div className="font-mono text-2xl text-center bg-mint rounded-xl py-4 my-4 tracking-wider">{code}</div>
        <button onClick={onDone} className="w-full rounded-lg bg-ink text-white font-semibold py-3">I've saved it, continue</button>
      </div>
    </div>
  );
}

function Game({ user }: { user: User }) {
  const booted = useRef(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (booted.current) return; booted.current = true;
    installPlatform(user);
    import('./game/engine.js').then(m => m.boot());
  }, [user]);
  return (
    <>
      <div id="small"><div><h2>CORP LIFE runs on a laptop or PC</h2><p>The workstation needs a screen at least 1024px wide.</p></div></div>
      <div id="app"></div>
      <div id="modal"></div>
      <div id="toasts"></div>
      <button onClick={() => setOpen(true)} title="Account" className="fixed left-3 bottom-3 z-40 rounded-full bg-ink text-mint w-11 h-11 font-display font-bold border border-neutral-700">{user.name.split(' ').map(w => w[0]).slice(0, 2).join('')}</button>
      {open && <Account user={user} onClose={() => setOpen(false)} />}
    </>
  );
}

function Account({ user, onClose }: { user: User; onClose: () => void }) {
  const [cvs, setCvs] = useState<any[]>([]), [backups, setBackups] = useState<any[]>([]), [usage, setUsage] = useState<any>(null);
  const [confirm, setConfirm] = useState(''), [msg, setMsg] = useState('');
  const load = () => { api('/api/cv').then(r => setCvs(r.cvs)); api('/api/save/backups').then(r => setBackups(r.backups)); api('/api/usage').then(setUsage); };
  useEffect(load, []);
  const careers: Record<string, string> = { cs: 'Customer Care', it: 'IT Help Desk', va: 'Virtual Assistant' };
  return (
    <div className="fixed inset-0 z-50 bg-black/60 grid place-items-center p-6" onClick={onClose}>
      <div className="bg-white rounded-2xl p-7 w-full max-w-lg max-h-[90vh] overflow-auto" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-start"><div><h2 className="font-display text-2xl m-0">{user.name}</h2><p className="text-neutral-500 m-0">{user.email}</p></div><button onClick={onClose} className="border rounded-lg px-3 py-1">Close</button></div>
        {usage && <p className="text-sm mt-4">CORP AI calls today: <b>{usage.aiCallsToday}</b> / {usage.aiLimit}. When the limit is reached the built-in engine takes over.</p>}
        <h3 className="font-display mt-6 mb-2">Private CVs</h3>
        {cvs.length ? cvs.map(c => <div key={c.career} className="flex justify-between items-center py-2 border-b text-sm"><span>{careers[c.career]}: {c.filename} ({Math.round(c.size / 1024)} KB)</span><span className="flex gap-2"><a href={`/api/cv/${c.career}`} className="underline">Download</a><button onClick={() => api(`/api/cv/${c.career}`, { method: 'DELETE' }).then(load)} className="text-red-700 underline bg-transparent border-0">Delete</button></span></div>) : <p className="text-sm text-neutral-500">No CVs uploaded.</p>}
        <h3 className="font-display mt-6 mb-2">Save backups</h3>
        {backups.length ? backups.map(b => <div key={b.id} className="flex justify-between py-2 border-b text-sm"><span>{new Date(b.saved_at).toLocaleString()}</span><button onClick={() => api(`/api/save/backups/${b.id}/restore`, { method: 'POST', body: {} }).then(() => location.reload())} className="underline bg-transparent border-0">Restore</button></div>) : <p className="text-sm text-neutral-500">Backups appear as you play.</p>}
        <div className="flex gap-2 mt-6"><button onClick={() => api('/api/auth/logout', { method: 'POST', body: {} }).then(() => location.reload())} className="rounded-lg bg-ink text-white px-4 py-2 font-semibold">Log out</button></div>
        <h3 className="font-display mt-8 mb-2 text-red-700">Delete account</h3>
        <p className="text-sm text-neutral-600 m-0">Permanently deletes your account, every save, backup and stored CV.</p>
        <div className="flex gap-2 mt-2"><input value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="Type DELETE" className="border rounded-lg px-3 py-2 flex-1" /><button onClick={() => api('/api/account', { method: 'DELETE', body: { confirm } }).then(() => location.reload()).catch(e => setMsg(e.message))} className="rounded-lg bg-red-700 text-white px-4 py-2 font-semibold">Delete</button></div>
        {msg && <p className="text-red-700 text-sm">{msg}</p>}
      </div>
    </div>
  );
}
