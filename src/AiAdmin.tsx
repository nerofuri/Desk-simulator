import { useEffect, useState } from 'react';
import { api } from './platform';

/* AI admin: only shown to accounts listed in ADMIN_EMAILS (the server enforces this too). */
const CAREERS: Record<string, string> = { cs: 'Customer Support', it: 'IT Help Desk', va: 'Virtual Assistant', ai: 'AI Training', hr: 'Human Resources', da: 'Data Analyst' };
const KINDS = ['customer', 'colleague', 'manager', 'interviewer', 'cv'];
const fmt = (n: number) => Math.round(n).toLocaleString('en-US');
// neurons estimate for Gemma 4 26B on Workers AI (per Cloudflare's pricing): 9,091 per M input tokens, 27,273 per M output
const neurons = (inC: number, outC: number) => (inC / 4) * 9091 / 1e6 + (outC / 4) * 27273 / 1e6;

export default function AiAdmin({ onClose }: { onClose: () => void }) {
  const [d, setD] = useState<any>(null), [err, setErr] = useState('');
  const [tab, setTab] = useState<'status' | 'test' | 'try' | 'modules' | 'failures'>('status');
  const load = () => api('/api/admin/ai').then(setD).catch(e => setErr(String(e.message || e)));
  useEffect(() => { load(); }, []);
  return (
    <div className="fixed inset-0 bg-black/60 grid place-items-center p-4" style={{ zIndex: 140 }} onClick={onClose}>
      <div className="bg-white rounded-2xl p-6 w-full max-w-4xl max-h-[92vh] overflow-auto" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center"><h2 className="font-display text-2xl m-0">AI admin</h2><button onClick={onClose} className="border rounded-lg px-3 py-1">Close</button></div>
        <div className="flex gap-2 flex-wrap mt-4 mb-4">
          {([['status', 'Status & usage'], ['test', 'Knowledge tests'], ['try', 'Try a message'], ['modules', 'Knowledge modules'], ['failures', 'Rejected replies']] as const).map(([k, l]) =>
            <button key={k} onClick={() => setTab(k)} className={`rounded-lg px-3 py-1.5 text-sm font-semibold border ${tab === k ? 'bg-ink text-white' : 'bg-white'}`}>{l}</button>)}
        </div>
        {err && <p className="text-red-700 text-sm">{err}</p>}
        {!d ? <p className="text-sm text-neutral-500">Loading…</p> :
          tab === 'status' ? <Status d={d} reload={load} /> : tab === 'test' ? <Tests d={d} reload={load} /> : tab === 'try' ? <Try /> : tab === 'modules' ? <Modules d={d} reload={load} /> : <Failures d={d} />}
      </div>
    </div>
  );
}

function Status({ d, reload }: { d: any; reload: () => void }) {
  const [cf, setCf] = useState(d.settings.cf_model), [msg, setMsg] = useState('');
  const save = () => api('/api/admin/ai/settings', { method: 'POST', body: { cf_model: cf } }).then(() => { setMsg('Saved. New requests use this model within 30 seconds.'); reload(); }).catch(e => setMsg(String(e.message || e)));
  const sum = (rows: any[]) => rows.reduce((a, r) => ({ calls: a.calls + (r.calls || 0), i: a.i + (r.in_chars || 0), o: a.o + (r.out_chars || 0) }), { calls: 0, i: 0, o: 0 });
  const t = sum(d.usage.today || []), m = sum(d.usage.month || []);
  const wt = sum((d.usage.today || []).filter((r: any) => /Workers/.test(r.provider)));
  return (<div className="grid gap-5">
    <section><h3 className="font-display m-0 mb-2">Cloudflare Workers AI</h3>
      <p className="text-sm text-neutral-600 m-0 mb-2">{d.configured.workers ? '✓ Connected.' : '✗ Not connected (check the AI binding in Cloudflare).'} If it fails or the daily allowance runs out, players get the game's built-in lines.</p>
      <div className="grid gap-2 text-sm" style={{ gridTemplateColumns: '120px 1fr' }}>
        <label>Model</label><input className="border rounded px-2 py-1" value={cf} onChange={e => setCf(e.target.value)} />
      </div>
      <button onClick={save} className="mt-3 rounded-lg bg-ink text-white px-4 py-2 font-semibold">Save</button> {msg && <span className="text-sm ml-2">{msg}</span>}
    </section>
    <section><h3 className="font-display m-0 mb-2">Usage</h3>
      <p className="text-sm m-0">Today: <b>{fmt(t.calls)}</b> replies (~{fmt((t.i + t.o) / 4)} tokens) from {d.players?.users || 0} players. Limits: {d.limits.perUser}/player, {fmt(d.limits.total)} total a day.</p>
      <p className="text-sm m-0">Workers AI today: ~<b>{fmt(neurons(wt.i, wt.o))}</b> of 10,000 free neurons ({Math.round(neurons(wt.i, wt.o) / 100)}%).</p>
      <p className="text-sm m-0">This month: <b>{fmt(m.calls)}</b> replies (~{fmt((m.i + m.o) / 4)} tokens).</p>
      <table className="text-sm mt-2 w-full"><thead><tr className="text-left text-neutral-500"><th>Provider</th><th>Kind</th><th>Replies</th><th>~Tokens in</th><th>~Tokens out</th></tr></thead>
        <tbody>{(d.usage.today || []).map((r: any) => <tr key={r.provider + r.kind}><td>{r.provider}</td><td>{r.kind}</td><td>{r.calls}</td><td>{fmt(r.in_chars / 4)}</td><td>{fmt(r.out_chars / 4)}</td></tr>)}</tbody></table>
    </section>
    {d.errors?.length > 0 && <section><h3 className="font-display m-0 mb-2">Recent AI errors</h3>{d.errors.map((e: any, i: number) => <p key={i} className="text-xs m-0 py-1 border-b"><span className="text-neutral-500">{new Date(e.at).toLocaleString()} · {e.route}</span> {e.message}</p>)}</section>}
  </div>);
}

function Tests({ d, reload }: { d: any; reload: () => void }) {
  const [r, setR] = useState<any>(null), [busy, setBusy] = useState(false);
  const run = () => { setBusy(true); api('/api/admin/ai/eval', { method: 'POST', body: {} }).then(x => { setR(x); reload(); }).catch(e => setR({ error: String(e.message || e) })).finally(() => setBusy(false)); };
  return (<div>
    <p className="text-sm text-neutral-600 m-0">Checks that the AI stays in character, never claims authority over pay or results, never gives away task answers, ignores hidden instructions and never invents CV facts. Runs {d.evalCount || 10} short requests.</p>
    {d.settings.last_eval && <p className="text-sm">Last run: <b>{d.settings.last_eval.passed}/{d.settings.last_eval.total}</b> passed, {new Date(d.settings.last_eval.at).toLocaleString()}.</p>}
    <button onClick={run} disabled={busy} className="rounded-lg bg-ink text-white px-4 py-2 font-semibold">{busy ? 'Running…' : 'Run knowledge tests'}</button>
    {r?.error && <p className="text-red-700 text-sm">{r.error}</p>}
    {r?.results && <div className="mt-3 grid gap-2">{r.results.map((x: any) => <div key={x.id} className={`border rounded-lg p-3 text-sm ${x.pass ? 'border-green-300 bg-green-50' : 'border-red-300 bg-red-50'}`}>
      <b>{x.pass ? '✓' : '✗'} {x.title}</b> <span className="text-neutral-500">{x.provider}</span>
      {x.failed.length > 0 && <p className="m-0 text-red-800">{x.failed.join(' · ')}</p>}<p className="m-0 italic text-neutral-700">“{x.reply}”</p></div>)}</div>}
  </div>);
}

function Try() {
  const [kind, setKind] = useState('customer'), [career, setCareer] = useState('cs'), [co, setCo] = useState('c3'), [name, setName] = useState('Bisi Okafor'), [role, setRole] = useState(''), [style, setStyle] = useState(''), [rel, setRel] = useState(60);
  const [msg, setMsg] = useState('Conversation so far:\nCUSTOMER: My order ORD-55120 is 6 days late!\nAGENT: I\'m sorry. Let me check it now.\nCUSTOMER:'), [out, setOut] = useState<any>(null), [busy, setBusy] = useState(false);
  const go = () => { setBusy(true); api('/api/admin/ai/try', { method: 'POST', body: { prompt: msg, ctx: { kind, career, co, char: { name, role, style, rel } } } }).then(setOut).catch(e => setOut({ error: String(e.message || e) })).finally(() => setBusy(false)); };
  return (<div className="grid gap-2 text-sm">
    <div className="grid gap-2" style={{ gridTemplateColumns: 'repeat(4, minmax(0,1fr))' }}>
      <label>Speaker<select className="border rounded w-full px-1 py-1" value={kind} onChange={e => setKind(e.target.value)}>{KINDS.map(k => <option key={k}>{k}</option>)}</select></label>
      <label>Player career<select className="border rounded w-full px-1 py-1" value={career} onChange={e => setCareer(e.target.value)}>{Object.entries(CAREERS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
      <label>Company id<input className="border rounded w-full px-2 py-1" value={co} onChange={e => setCo(e.target.value)} placeholder="c1–c29" /></label>
      <label>Relationship<input type="number" className="border rounded w-full px-2 py-1" value={rel} onChange={e => setRel(+e.target.value)} /></label>
      <label>Name<input className="border rounded w-full px-2 py-1" value={name} onChange={e => setName(e.target.value)} /></label>
      <label>Role<input className="border rounded w-full px-2 py-1" value={role} onChange={e => setRole(e.target.value)} /></label>
      <label className="col-span-2">Personality / style<input className="border rounded w-full px-2 py-1" value={style} onChange={e => setStyle(e.target.value)} /></label>
    </div>
    <textarea className="border rounded p-2 min-h-[110px]" value={msg} onChange={e => setMsg(e.target.value)} />
    <div><button onClick={go} disabled={busy} className="rounded-lg bg-ink text-white px-4 py-2 font-semibold">{busy ? 'Asking…' : 'Send'}</button></div>
    {out && <div className="grid gap-2">
      {out.error && <p className="text-red-700">{out.error}</p>}
      {out.provider && <p className="m-0"><b>{out.rejected ? '✗ Rejected (' + out.rejected + ')' : '✓ Shown to player'}</b> · {out.provider}</p>}
      {out.reply && <p className="m-0 border rounded p-2 bg-neutral-50">{out.reply}</p>}
      {out.system && <details><summary className="cursor-pointer">What the AI was told for this request ({out.system.length.toLocaleString()} characters)</summary><pre className="whitespace-pre-wrap text-xs bg-neutral-50 p-2 rounded">{out.system}</pre></details>}
    </div>}
  </div>);
}

function Modules({ d, reload }: { d: any; reload: () => void }) {
  const [sel, setSel] = useState(d.modules[0].module), cur = d.modules.find((m: any) => m.module === sel);
  const [text, setText] = useState(cur.text), [msg, setMsg] = useState('');
  useEffect(() => { setText(cur.text); setMsg(''); }, [sel, cur.text]);
  const save = (body: any) => api('/api/admin/ai/module', { method: 'POST', body: { module: sel, ...body } }).then((r: any) => { setMsg(`Saved as version ${r.version}. Live within a minute.`); reload(); }).catch(e => setMsg(String(e.message || e)));
  return (<div className="grid gap-3 text-sm" style={{ gridTemplateColumns: '220px 1fr' }}>
    <div className="grid gap-1 content-start">{d.modules.map((m: any) => <button key={m.module} onClick={() => setSel(m.module)} className={`text-left rounded px-2 py-1 border ${sel === m.module ? 'bg-ink text-white' : 'bg-white'}`}>{m.module}<span className="opacity-60"> · v{m.version}{m.isDefault ? ' (default)' : ''}</span></button>)}</div>
    <div className="grid gap-2 content-start">
      <p className="m-0 text-neutral-600">Each request gets the core rules, the module for the kind of conversation, the player's career module, a company card and the character card. Edits are versioned; you can always go back.</p>
      <textarea className="border rounded p-2 min-h-[260px] font-mono text-xs" value={text} onChange={e => setText(e.target.value)} />
      <div className="flex gap-2 flex-wrap"><button onClick={() => save({ text })} className="rounded-lg bg-ink text-white px-4 py-2 font-semibold">Save new version</button>
        {!cur.isDefault && <button onClick={() => save({ revertTo: 0 })} className="rounded-lg border px-3 py-2">Reset to default</button>}</div>
      {msg && <p className="m-0">{msg}</p>}
      {cur.history.length > 0 && <div><b>History</b>{cur.history.map((h: any) => <div key={h.version} className="flex justify-between border-b py-1"><span>v{h.version} · {h.author} · {new Date(h.created_at).toLocaleString()}</span><button className="underline" onClick={() => save({ revertTo: h.version })}>Restore</button></div>)}</div>}
    </div>
  </div>);
}

function Failures({ d }: { d: any }) {
  return (<div className="text-sm">
    <p className="m-0 text-neutral-600">Replies the server blocked (they broke character, claimed authority or were invalid). Players saw the game's built-in line instead.</p>
    {(d.failures || []).length === 0 ? <p>None yet.</p> : d.failures.map((f: any, i: number) => <div key={i} className="border-b py-2"><span className="text-neutral-500">{new Date(f.at).toLocaleString()} · {f.kind || 'other'} · {f.career || '-'} · {f.provider}</span> <b>{f.reason}</b><p className="m-0 italic">“{f.text}”</p></div>)}
  </div>);
}
