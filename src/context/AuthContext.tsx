import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { fetchUserRoles, probePhaseTables, type ConnectorState } from '../lib/portalService';
import type { UserRole } from '../lib/portalLogic';

interface AuthContextValue {
  session: Session | null;
  user: User | null;
  roles: UserRole[];
  rolesState: ConnectorState;
  loading: boolean;
  isConfigured: boolean;
  phase2Ready: boolean;
  phase3Ready: boolean;
  isStaff: boolean;
  isAdmin: boolean;
  refreshStatus: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [roles, setRoles] = useState<UserRole[]>(['applicant']);
  const [rolesState, setRolesState] = useState<ConnectorState>(isSupabaseConfigured ? 'live' : 'not_configured');
  const [loading, setLoading] = useState<boolean>(isSupabaseConfigured);
  const [phase2Ready, setPhase2Ready] = useState(false);
  const [phase3Ready, setPhase3Ready] = useState(false);

  const refreshStatus = useCallback(async () => {
    const probe = await probePhaseTables();
    setPhase2Ready(probe.phase2Ready);
    setPhase3Ready(probe.phase3Ready);
  }, []);

  useEffect(() => {
    let active = true;
    void refreshStatus();

    if (!supabase) {
      setLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      setSession(data.session ?? null);
      setLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!active) return;
      setSession(nextSession ?? null);
    });

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, [refreshStatus]);

  useEffect(() => {
    let active = true;
    if (!session?.user) {
      setRoles(['applicant']);
      return;
    }
    fetchUserRoles(session.user.id).then((res) => {
      if (!active) return;
      setRoles(res.roles);
      setRolesState(res.state);
    });
    return () => {
      active = false;
    };
  }, [session?.user]);

  const signOut = useCallback(async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setSession(null);
    setRoles(['applicant']);
  }, []);

  const value = useMemo<AuthContextValue>(() => {
    const isAdmin = roles.includes('admin') || roles.includes('super_admin');
    const isStaff = isAdmin || roles.includes('reviewer') || roles.includes('auditor');
    return {
      session,
      user: session?.user ?? null,
      roles,
      rolesState,
      loading,
      isConfigured: isSupabaseConfigured,
      phase2Ready,
      phase3Ready,
      isStaff,
      isAdmin,
      refreshStatus,
      signOut,
    };
  }, [session, roles, rolesState, loading, phase2Ready, phase3Ready, refreshStatus, signOut]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
