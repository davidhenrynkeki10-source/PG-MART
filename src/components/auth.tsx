'use client';

import type { Session } from '@supabase/supabase-js';
import Link from 'next/link';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { getSupabase } from '@/lib/supabase';

export type Role = 'customer' | 'vendor' | 'rider' | 'admin';
type Auth = { ready: boolean; session: Session | null; role: Role | null; name: string; signOut: () => Promise<void> };

const AuthCtx = createContext<Auth>({ ready: false, session: null, role: null, name: '', signOut: async () => {} });
export const useAuth = () => useContext(AuthCtx);

export function AuthProvider({ children }: { children: ReactNode }) {
  const enabled = !!getSupabase();
  const [session, setSession] = useState<Session | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [profile, setProfile] = useState<{ uid: string; role: Role; name: string } | null>(null);
  const uid = session?.user.id;

  useEffect(() => {
    const sb = getSupabase();
    if (!sb) return;
    sb.auth.getSession().then(({ data }) => { setSession(data.session); setLoaded(true); });
    const { data } = sb.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    const sb = getSupabase();
    if (!sb || !uid) return;
    sb.from('profiles').select('role, full_name').eq('id', uid).single().then(({ data }) => {
      if (data) setProfile({ uid, role: data.role as Role, name: data.full_name ?? '' });
    });
  }, [uid]);

  const mine = profile && profile.uid === uid ? profile : null;
  const value: Auth = {
    ready: !enabled || loaded,
    session,
    role: mine?.role ?? null,
    name: mine?.name ?? '',
    signOut: async () => { await getSupabase()?.auth.signOut(); },
  };
  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}

export function StaffLink() {
  const { role } = useAuth();
  const rider = role === 'rider' || role === 'admin';
  const href = rider ? '/rider' : role === 'vendor' ? '/vendor' : '/login';
  const label = rider ? 'Open the rider screen' : role === 'vendor' ? 'Open the shop screen' : 'Shop and rider login';
  return <Link href={href}>{label}</Link>;
}
