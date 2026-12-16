import { useState, useEffect, useCallback } from "react";
import type { Session } from "@supabase/supabase-js";
import { getSupabase } from "./supabase";

export interface AdminUser {
  email: string;
  name: string;
  role: "admin";
  avatar?: string;
  lastLogin: string;
}

function toAdminUser(session: Session): AdminUser {
  const email = session.user.email || "";
  return {
    email,
    name: session.user.user_metadata?.full_name || email.split("@")[0],
    role: "admin",
    lastLogin: session.user.last_sign_in_at || new Date().toISOString(),
  };
}

// The database decides who is an admin (cms_admins allow-list); the browser only asks.
async function isCmsAdmin(): Promise<boolean> {
  const supabase = getSupabase();
  if (!supabase) return false;
  const { data, error } = await supabase.rpc("is_cms_admin");
  return !error && data === true;
}

/** Access token of the signed-in admin, for calling the site's own /api/admin endpoints. */
export async function getAdminAccessToken(): Promise<string | null> {
  const supabase = getSupabase();
  if (!supabase) return null;
  const { data } = await supabase.auth.getSession();
  return data.session?.access_token ?? null;
}

export function useAdminAuth() {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) {
      setIsLoading(false);
      return;
    }
    let active = true;

    const apply = async (session: Session | null) => {
      const allowed = session ? await isCmsAdmin() : false;
      if (!active) return;
      setUser(session && allowed ? toAdminUser(session) : null);
      setIsLoading(false);
    };

    supabase.auth.getSession().then(({ data }) => apply(data.session));
    // Deferred: calling Supabase from inside this callback can deadlock the auth client.
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setTimeout(() => apply(session), 0);
    });

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const login = useCallback(
    async (
      emailInput: string,
      passwordInput: string,
    ): Promise<{ success: boolean; error?: string }> => {
      const email = emailInput.trim().toLowerCase();
      const password = passwordInput;

      if (!email || !password) {
        return { success: false, error: "Please enter both an email and password" };
      }

      const supabase = getSupabase();
      if (!supabase) {
        return {
          success: false,
          error: "Admin sign-in is not configured yet. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.",
        };
      }

      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error || !data.session) {
        return {
          success: false,
          error: "Invalid admin credentials. Please verify your email and password.",
        };
      }

      if (!(await isCmsAdmin())) {
        await supabase.auth.signOut();
        return { success: false, error: "This account is not authorized for the admin panel." };
      }

      setUser(toAdminUser(data.session));
      return { success: true };
    },
    [],
  );

  const logout = useCallback(() => {
    getSupabase()?.auth.signOut();
    setUser(null);
  }, []);

  return {
    user,
    isAuthenticated: Boolean(user),
    isLoading,
    login,
    logout,
  };
}
