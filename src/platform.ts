/**
 * Platform adapter. The game engine talks to `window.claude.use(name)` for
 * persistence, identity and AI. Here those calls are backed by our own
 * Cloudflare API, so the same engine runs on Cloudflare Pages.
 */
export type User = { id: string; email: string; name: string; admin?: boolean };

export async function api<T = any>(path: string, opts: { method?: string; body?: unknown; raw?: BodyInit; headers?: Record<string, string> } = {}): Promise<T> {
  const res = await fetch(path, {
    method: opts.method || 'GET',
    credentials: 'same-origin',
    headers: opts.raw ? opts.headers : { 'content-type': 'application/json', ...(opts.headers || {}) },
    body: opts.raw ?? (opts.body !== undefined ? JSON.stringify(opts.body) : undefined),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error((data as any).error || res.statusText), { status: res.status, code: res.status === 429 ? 'rate_limited' : 'unavailable' });
  return data as T;
}

export function installPlatform(user: User) {
  const w = window as any;
  w.__UID = user.id;

  const db = {
    doc: (_path: string) => ({
      get: async () => {
        const r = await api<{ exists: boolean; json?: string; saved?: number }>('/api/save');
        return { exists: r.exists, data: () => (r.exists ? { json: r.json, saved: r.saved } : undefined), metadata: { fromCache: false, hasPendingWrites: false } };
      },
      set: async (d: { json: string; saved: number }) => { await api('/api/save', { method: 'PUT', body: { json: d.json, saved: d.saved } }); },
    }),
  };

  const flatten = (p: unknown) => (typeof p === 'string' ? p : Array.isArray(p) ? p.map((m: any) => `${m.role}: ${m.content}`).join('\n') : String(p));
  const sample = Object.assign(
    // ctx tells the server who is speaking (customer, colleague, interviewer…), so it sends the model only the knowledge it needs
    async (prompt: unknown, opts: { cache?: boolean; ctx?: unknown } = {}) => {
      const r = await api<{ text: string }>('/api/ai', { method: 'POST', body: { prompt: flatten(prompt), cache: opts.cache, ctx: opts.ctx } });
      return { text: r.text, truncated: false };
    },
    {
      json: async (prompt: unknown, opts: { cache?: boolean; ctx?: unknown } = {}) => {
        const r = await api<{ value: unknown }>('/api/ai', { method: 'POST', body: { prompt: flatten(prompt), json: true, cache: opts.cache, ctx: opts.ctx } });
        return r.value;
      },
    }
  );

  w.claude = {
    use: async (name: string) => (name === 'db' ? db : name === 'user' ? { id: async () => user.id } : name === 'sample' ? sample : null),
  };

  // Settings → Test AI connection: which provider answers on this server
  w.__aiStatus = () => fetch('/api/ai/status', { credentials: 'same-origin' }).then(r => r.json());

  // Weekly reviews and employment history go to D1 so the career record survives save resets.
  // AI Training tasks are re-graded on the server from their seed; the server's score is the one recorded.
  w.__aiVerify = (p: unknown) =>
    fetch('/api/verify', { method: 'POST', body: JSON.stringify(p), credentials: 'same-origin', headers: { 'content-type': 'application/json' } })
      .then(r => (r.ok ? r.json() : null));
  // Sales deals: the server recomputes value and commission from the company's catalogue and policy.
  w.__salesDeal = (p: unknown) => api<{ ok: boolean; net?: number; total?: number; commission?: number; error?: string }>('/api/sales/deal', { method: 'POST', body: p });
  // Achievements are stored once on the server; ones it has records for are checked against them first.
  w.__achClaim = (id: string, career: string) => api<{ ok: boolean; source?: string }>('/api/ach/claim', { method: 'POST', body: { id, career } });
  w.__achList = () => api<{ ids: { id: string; at: number; source: string }[] }>('/api/ach');
  // Server voice for call clips when the device has no built-in speech voice.
  w.__tts = (p: unknown) =>
    fetch('/api/tts', { method: 'POST', body: JSON.stringify(p), credentials: 'same-origin', headers: { 'content-type': 'application/json' } })
      .then(r => (r.ok ? r.blob() : null)).then(b => (b ? URL.createObjectURL(b) : null));
  w.__onRecord = (r: unknown) => {
    fetch('/api/record', { method: 'POST', body: JSON.stringify(r), credentials: 'same-origin', headers: { 'content-type': 'application/json' } }).catch(() => {});
  };

  // Keep a private copy of every uploaded CV in R2 (the engine parses it locally).
  w.__onCvFile = (file: File, career: string) => {
    if (file.size > 2 * 1024 * 1024) return;
    fetch(`/api/cv?career=${encodeURIComponent(career)}`, { method: 'POST', body: file, credentials: 'same-origin', headers: { 'x-filename': file.name } }).catch(() => {});
  };
}
