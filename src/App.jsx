import { useEffect, useState } from "react";
import { supabase } from "./lib/supabaseClient";
import { Login } from "./pages/Login";

export default function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Verifica sessão ativa ao carregar
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    // Escuta mudanças de autenticação (login/logout)
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  if (loading) return <p style={{ padding: "2rem" }}>Carregando...</p>;

  if (!session) return <Login onSuccess={(data) => setSession(data.session)} />;

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Bem-vindo, {session.user.email}</h1>
      <button onClick={() => supabase.auth.signOut()}>Sair</button>
    </div>
  );
}