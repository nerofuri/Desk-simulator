import { useEffect, useRef, useState } from 'react';
import { api, installPlatform, type User } from './platform';
import './auth.css';
import AiAdmin from './AiAdmin';

type Mode = 'login' | 'register' | 'recover';

export default function App() {
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [code, setCode] = useState<string | null>(null);
  useEffect(() => { api<{ user: User }>('/api/me').then(r => setUser(r.user)).catch(() => setUser(null)); }, []);
  if (user === undefined) return <div className="auth" style={{ gridTemplateColumns: '1fr', placeItems: 'center' }}><div className="auth-logo"><b>DS</b>Desk Simulator</div></div>;
  if (code) return <RecoveryCode code={code} onDone={() => setCode(null)} />;
  if (!user) return <Auth onAuthed={(u, c) => { setUser(u); if (c) setCode(c); }} />;
  return <Game user={user} />;
}

function AiTest() {
  const [st, setSt] = useState<{ busy?: boolean; ok?: boolean; limited?: boolean; provider?: string; sample?: string; ms?: number; skipped?: string[]; error?: string; results?: any[]; build?: string } | null>(null);
  const run = async () => {
    setSt({ busy: true });
    try {
      const r = await fetch('/api/ai/ping', { credentials: 'same-origin', signal: AbortSignal.timeout(45_000) });
      const j = await r.json().catch(() => ({ error: `The server replied with an error (${r.status}).` }));
      setSt(r.ok ? j : { ok: false, limited: r.status === 429, error: j.error || `Error ${r.status}` });
    } catch (e) { setSt({ ok: false, error: /timeout|abort/i.test(String((e as Error)?.name || e)) ? 'The server took more than 45 seconds to answer.' : 'Could not reach the server.' }); }
  };
  return (
    <div className="ai-test">
      <div className="ai-test-row"><div><b>Test the AI</b><span>Sends one short test question to Cloudflare AI and Google Gemini.</span></div>
        <button type="button" className="btn-ghost" onClick={run} disabled={st?.busy}>{st?.busy ? 'Testing…' : 'Run test'}</button></div>
      {st && !st.busy && st.build && <p className="skip" style={{ fontSize: 12, opacity: .6, margin: '8px 0 0' }}>Server {st.build}</p>}
      {st && !st.busy && (st.results
        ? st.results.map((r: any) => r.ok
          ? <div key={r.name} className="ai-test-out ok"><p><b>✓ {r.name} answered</b> in {((r.ms || 0) / 1000).toFixed(1)}s</p><p className="q">“{r.sample}”</p></div>
          : <div key={r.name} className="ai-test-out bad"><p><b>✗ {r.name} did not answer</b></p><p className="skip">{r.error}</p></div>)
        : <div className="ai-test-out bad"><p><b>{st.limited ? 'Test limit reached' : '✗ The test could not run'}</b></p><p className="skip">{st.error}</p></div>)}
    </div>
  );
}

function Auth({ onAuthed }: { onAuthed: (u: User, recoveryCode?: string) => void }) {
  const [mode, setMode] = useState<Mode>('register');
  const [f, setF] = useState({ name: '', email: '', password: '', code: '' });
  const [show, setShow] = useState(false);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });
  const go = (m: Mode) => { setMode(m); setErr(''); };
  const pw = f.password;
  const strength = [pw.length >= 8, /[A-Z]/.test(pw) && /[a-z]/.test(pw), /\d/.test(pw), /[^A-Za-z0-9]/.test(pw) || pw.length >= 14].filter(Boolean).length;
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr(''); setBusy(true);
    try {
      if (mode === 'login') { const r = await api<{ user: User }>('/api/auth/login', { method: 'POST', body: { email: f.email, password: f.password } }); onAuthed(r.user); }
      if (mode === 'register') { const r = await api<{ user: User; recoveryCode: string }>('/api/auth/register', { method: 'POST', body: { name: f.name, email: f.email, password: f.password } }); onAuthed(r.user, r.recoveryCode); }
      if (mode === 'recover') { const r = await api<{ recoveryCode: string }>('/api/auth/recover', { method: 'POST', body: { email: f.email, code: f.code, password: f.password } }); const me = await api<{ user: User }>('/api/me'); onAuthed(me.user, r.recoveryCode); }
    } catch (e) { setErr((e as Error).message); } finally { setBusy(false); }
  }
  const title = mode === 'login' ? 'Welcome back' : mode === 'register' ? 'Start your career' : 'Recover your account';
  const sub = mode === 'login' ? 'Sign in to pick up where you clocked out.' : mode === 'register' ? 'Create a free account. Your first day starts with a CV.' : 'Use the recovery code you saved when you signed up.';
  return (
    <div className="auth">
      <section className="auth-hero">
        <div className="auth-logo"><b>DS</b>Desk Simulator</div>
        <div>
          <h1>Get hired.<br />Do the job.<br /><em>Build a career.</em></h1>
          <p className="lead">A realistic office simulator. Apply with your CV, get hired on merit, then do real customer, IT, executive, AI training, HR and data work, graded on company policy.</p>
        </div>
        <div className="auth-careers"><span><i />Customer Care</span><span><i />IT Help Desk</span><span><i />Virtual Assistant</span><span><i />AI Training</span><span><i />Human Resources</span><span><i />Data Analyst</span><span><i />Sales</span></div>
        <div className="auth-stats"><div><b>84</b><span>kinds of real work</span></div><div><b>29</b><span>companies, 7 careers</span></div><div><b>12</b><span>career levels</span></div></div>
        <div className="auth-desk" aria-hidden="true">
          <div className="bar"><i /><i /><i /><span>Corvane Bank · Help Desk · 10:42</span></div>
          <div className="body">
            <div className="dock"><i className="on" /><i /><i /><i /><i /></div>
            <div className="q">
              <div className="on"><b>Refund request: headphones</b><span>CS-48211</span><span className="chip a">32m</span></div>
              <div><b>VIP complaint: Precious</b><span>CS-10622</span><span className="chip r">Breached</span></div>
              <div><b>Cancellation request</b><span>CS-34365</span><span className="chip g">Resolved</span></div>
            </div>
            <div className="chat">
              <div className="c">My refund still hasn't arrived and this is the third time I'm asking.</div>
              <div className="a">I'm sorry, Ada. I've checked: it was issued Tuesday and will reach you within 2 working days.</div>
              <div className="score">✓ Verified · empathy · timeline: 94%</div>
            </div>
          </div>
        </div>
      </section>
      <section className="auth-side">
        <div className="auth-stack">
        <form className="auth-card" onSubmit={submit}>
          {mode !== 'recover' && <div className="seg" role="tablist"><button type="button" role="tab" aria-selected={mode === 'register'} className={mode === 'register' ? 'on' : ''} onClick={() => go('register')}>Create account</button><button type="button" role="tab" aria-selected={mode === 'login'} className={mode === 'login' ? 'on' : ''} onClick={() => go('login')}>Sign in</button></div>}
          <h2>{title}</h2>
          <p className="sub">{sub}</p>
          {err && <div className="err" role="alert">{err}</div>}
          {mode === 'register' && <label className="fld"><span>Full name</span><input value={f.name} onChange={set('name')} autoComplete="name" placeholder="e.g. Ada Okoro" required /></label>}
          <label className="fld"><span>Email</span><input type="email" value={f.email} onChange={set('email')} autoComplete="email" placeholder="you@example.com" required /></label>
          {mode === 'recover' && <label className="fld"><span>Recovery code</span><input className="mono" value={f.code} onChange={set('code')} placeholder="XXXX-XXXX-XXXX-XXXX" required /></label>}
          <label className="fld"><span>{mode === 'recover' ? 'New password' : 'Password'}</span>
            <div className="inp"><input type={show ? 'text' : 'password'} minLength={8} value={pw} onChange={set('password')} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} placeholder={mode === 'login' ? 'Your password' : 'At least 8 characters'} required /><button type="button" className="eye" onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</button></div>
            {mode !== 'login' && <><div className="meter4">{[0, 1, 2, 3].map(i => <i key={i} className={i < strength ? 'on' : ''} />)}</div><small>{pw.length < 8 ? 'Use 8 or more characters.' : strength >= 3 ? 'Strong password.' : 'Add numbers, capitals or symbols to make it stronger.'}</small></>}
          </label>
          <button className="primary" disabled={busy}>{busy && <span className="spin" />}{busy ? 'Please wait' : mode === 'login' ? 'Sign in' : mode === 'register' ? 'Create account' : 'Reset password'}</button>
          <div className="auth-foot">
            {mode === 'login' && <button type="button" className="linkbtn" onClick={() => go('recover')}>Forgot your password?</button>}
            {mode === 'recover' && <button type="button" className="linkbtn" onClick={() => go('login')}>Back to sign in</button>}
            {mode === 'register' && <span>Already have an account? <button type="button" className="linkbtn" onClick={() => go('login')}>Sign in</button></span>}
          </div>
                  </form>
        <AiTest />
        </div>
      </section>
    </div>
  );
}

function RecoveryCode({ code, onDone }: { code: string; onDone: () => void }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="auth" style={{ gridTemplateColumns: '1fr' }}>
      <section className="auth-side" style={{ background: 'var(--ink)', minHeight: '100vh' }}>
        <div className="auth-card">
          <h2>Save your recovery code</h2>
          <p className="sub">It's the only way back in if you forget your password. We show it once and store only a scrambled copy.</p>
          <div className="codebox">{code}</div>
          <button type="button" className="ghost" onClick={() => navigator.clipboard?.writeText(code).then(() => setCopied(true)).catch(() => {})}>{copied ? 'Copied ✓' : 'Copy code'}</button>
          <button type="button" className="primary" onClick={onDone}>I've saved it, continue</button>
        </div>
      </section>
    </div>
  );
}

function Game({ user }: { user: User }) {
  const booted = useRef(false);
  const [open, setOpen] = useState(false);
  (window as any).__openAccount = () => setOpen(true); // set before the engine boots so its sidebar avatar can open this panel
  useEffect(() => {
    if (booted.current) return; booted.current = true;
    installPlatform(user);
    import('./game/engine.js').then(m => m.boot());
  }, [user]);
  return (
    <>
      <div id="app"></div>
      <div id="modal"></div>
      <div id="toasts"></div>
      <button onClick={() => setOpen(true)} title="Account" style={{ zIndex: 120 }} className="acct-btn fixed left-3 bottom-3 rounded-full bg-ink text-mint w-11 h-11 font-display font-bold border border-neutral-700">{user.name.split(' ').map(w => w[0]).slice(0, 2).join('')}</button>
      {open && <Account user={user} onClose={() => setOpen(false)} />}
    </>
  );
}

function Account({ user, onClose }: { user: User; onClose: () => void }) {
  const [cvs, setCvs] = useState<any[]>([]), [backups, setBackups] = useState<any[]>([]), [usage, setUsage] = useState<any>(null), [rec, setRec] = useState<any>(null);
  const [confirm, setConfirm] = useState(''), [msg, setMsg] = useState('');
  const load = () => { api('/api/cv').then(r => setCvs(r.cvs)); api('/api/save/backups').then(r => setBackups(r.backups)); api('/api/usage').then(setUsage); api('/api/record').then(setRec).catch(() => {}); };
  useEffect(load, []);
  const careers: Record<string, string> = { cs: 'Customer Care', it: 'IT Help Desk', va: 'Virtual Assistant', ai: 'AI Training', hr: 'Human Resources', da: 'Data Analyst', sa: 'Sales' };
  const [admin, setAdmin] = useState(false);
  return (
    <div className="fixed inset-0 bg-black/60 grid place-items-center p-6" style={{ zIndex: 130 }} onClick={onClose}>
      <div className="bg-white rounded-2xl p-7 w-full max-w-lg max-h-[90vh] overflow-auto" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-start"><div><h2 className="font-display text-2xl m-0">{user.name}</h2><p className="text-neutral-500 m-0">{user.email}</p></div><button onClick={onClose} className="border rounded-lg px-3 py-1">Close</button></div>
        <h3 className="font-display mt-6 mb-2">Career record</h3>
        {rec && rec.careers && rec.careers.length ? <>
          {rec.careers.map((c: any) => <div key={c.career} className="flex justify-between py-1 text-sm"><span>{careers[c.career] || c.career}</span><span>{c.weeks} weeks · average {c.avg}% · best {c.best}%</span></div>)}
          {rec.jobs.slice(0, 5).map((j: any) => <div key={j.career + j.company + j.start_week} className="flex justify-between py-1 text-sm border-b"><span>{j.title}</span><span className="text-neutral-500">{j.status}{j.reference ? ' · ' + j.reference + ' reference' : ''}</span></div>)}
        </> : <p className="text-sm text-neutral-500">Your weekly reviews and jobs appear here after your first shift.</p>}
        <h3 className="font-display mt-6 mb-2">Private CVs</h3>
        {cvs.length ? cvs.map(c => <div key={c.career} className="flex justify-between items-center py-2 border-b text-sm"><span>{careers[c.career]}: {c.filename} ({Math.round(c.size / 1024)} KB)</span><span className="flex gap-2"><a href={`/api/cv/${c.career}`} className="underline">Download</a><button onClick={() => api(`/api/cv/${c.career}`, { method: 'DELETE' }).then(load)} className="text-red-700 underline bg-transparent border-0">Delete</button></span></div>) : <p className="text-sm text-neutral-500">No CVs uploaded.</p>}
        <h3 className="font-display mt-6 mb-2">Save backups</h3>
        {backups.length ? backups.map(b => <div key={b.id} className="flex justify-between py-2 border-b text-sm"><span>{new Date(b.saved_at).toLocaleString()}</span><button onClick={() => api(`/api/save/backups/${b.id}/restore`, { method: 'POST', body: {} }).then(() => location.reload())} className="underline bg-transparent border-0">Restore</button></div>) : <p className="text-sm text-neutral-500">Backups appear as you play.</p>}
        {(user as any).admin && <><h3 className="font-display mt-6 mb-2">Administration</h3><button onClick={() => setAdmin(true)} className="rounded-lg border px-4 py-2 font-semibold">AI admin</button></>}
        {admin && <AiAdmin onClose={() => setAdmin(false)} />}
        <div className="flex gap-2 mt-6"><button onClick={() => api('/api/auth/logout', { method: 'POST', body: {} }).then(() => location.reload())} className="rounded-lg bg-ink text-white px-4 py-2 font-semibold">Log out</button></div>
        <h3 className="font-display mt-8 mb-2 text-red-700">Delete account</h3>
        <p className="text-sm text-neutral-600 m-0">Permanently deletes your account, every save, backup and stored CV.</p>
        <div className="flex gap-2 mt-2"><input value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="Type DELETE" className="border rounded-lg px-3 py-2 flex-1" /><button onClick={() => api('/api/account', { method: 'DELETE', body: { confirm } }).then(() => location.reload()).catch(e => setMsg(e.message))} className="rounded-lg bg-red-700 text-white px-4 py-2 font-semibold">Delete</button></div>
        {msg && <p className="text-red-700 text-sm">{msg}</p>}
      </div>
    </div>
  );
}
