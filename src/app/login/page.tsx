'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';
import { getSupabase } from '@/lib/supabase';

function StaffLogin() {
  const router = useRouter();
  const raw = useSearchParams().get('next') || '/';
  const next = raw.startsWith('/') && !raw.startsWith('//') ? raw : '/';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const sb = getSupabase();
    if (!sb) { setMsg('The site is not connected yet.'); return; }
    setBusy(true);
    setMsg('');
    const { data, error } = await sb.auth.signInWithPassword({ email, password });
    if (error || !data.user) { setBusy(false); setMsg(error?.message ?? 'Could not sign in'); return; }
    let dest = next;
    if (next === '/') {
      const { data: p } = await sb.from('profiles').select('role').eq('id', data.user.id).single();
      if (p?.role === 'vendor') dest = '/vendor';
      else if (p?.role === 'rider' || p?.role === 'admin') dest = '/rider';
    }
    setBusy(false);
    router.push(dest);
  }

  return (
    <form className="form" onSubmit={submit}>
      <h1>Shop and rider login</h1>
      <p className="mu">For shop and rider accounts only. Customers do not need to sign in.</p>
      <input className="fi" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
      <input className="fi" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" />
      {msg && <p className="msg">{msg}</p>}
      <button className="go" disabled={busy}>{busy ? 'Please wait…' : 'Sign in'}</button>
    </form>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="empty">Loading…</div>}>
      <StaffLogin />
    </Suspense>
  );
}
