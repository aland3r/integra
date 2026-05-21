import { useState } from "react";
import { api } from "../lib/apiClient";

export function useAuth() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function signIn(matricula, senha) {
    setLoading(true);
    setError(null);
    try {
      const data = await api.login(matricula, senha);
      setLoading(false);
      return data;
    } catch (e) {
      setError(e.message);
      setLoading(false);
      return null;
    }
  }

  function signOut() {
    api.logout();
    window.location.reload();
  }

  return { signIn, signOut, loading, error };
}
