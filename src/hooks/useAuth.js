import { useState } from "react";
import { supabase } from "../lib/supabaseClient";

export function useAuth() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function signIn(email, password) {
    setLoading(true);
    setError(null);

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return null;
    }

    return data;
  }

  async function signOut() {
    await supabase.auth.signOut();
  }

  return { signIn, signOut, loading, error };
}