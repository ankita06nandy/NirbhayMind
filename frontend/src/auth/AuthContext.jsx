import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { supabase } from "../lib/supabase";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileError, setProfileError] = useState("");

  const refreshProfile = useCallback(async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setProfile(null);
      setProfileError("");
      return null;
    }
    setProfileLoading(true);
    setProfileError("");
    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("id,email,full_name,phone,role,victim_id,counsellor_id,district,state")
        .eq("id", user.id)
        .single();
      if (error) throw error;
      setProfile(data);
      setProfileError("");
      return data;
    } catch (error) {
      setProfileError(error.message || "Unable to load your account profile");
      throw error;
    } finally {
      setProfileLoading(false);
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    supabase.auth.getSession().then(({ data, error }) => {
      if (!mounted) return;
      if (error) console.error("Unable to restore Supabase session:", error.message);
      setSession(data?.session ?? null);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      if (!nextSession) setProfile(null);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    let active = true;
    if (!session?.user) {
      setProfile(null);
      setProfileError("");
      setProfileLoading(false);
      return undefined;
    }
    setProfileLoading(true);
    setProfileError("");
    supabase
      .from("profiles")
      .select("id,email,full_name,phone,role,victim_id,counsellor_id,district,state")
      .eq("id", session.user.id)
      .single()
      .then(({ data, error }) => {
        if (!active) return;
        if (error) {
          console.error("Unable to load NirbhayMind profile:", error.message);
          setProfile(null);
          setProfileError(error.message || "Unable to load your account profile");
        } else {
          setProfile(data);
          setProfileError("");
        }
        setProfileLoading(false);
      });
    return () => { active = false; };
  }, [session?.user?.id]);

  const signUp = useCallback(async ({ email, password, fullName }) => {
    return supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
        emailRedirectTo: window.location.origin,
      },
    });
  }, []);

  const signIn = useCallback((email, password) => (
    supabase.auth.signInWithPassword({ email, password })
  ), []);

  const signOut = useCallback(() => supabase.auth.signOut(), []);
  const resetPassword = useCallback((email) => (
    supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    })
  ), []);
  const updatePassword = useCallback((password) => (
    supabase.auth.updateUser({ password })
  ), []);

  const value = useMemo(() => ({
    session,
    user: session?.user ?? null,
    profile,
    loading,
    profileLoading,
    profileError,
    refreshProfile,
    signUp,
    signIn,
    signOut,
    resetPassword,
    updatePassword,
  }), [session, profile, loading, profileLoading, profileError, refreshProfile, signUp, signIn, signOut, resetPassword, updatePassword]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
