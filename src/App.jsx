import { useEffect, useState } from "react";
import { supabase } from "./lib/supabaseClient";
import { Login } from "./pages/Login";
import { AppLayout } from "./components/layout/AppLayout";
import { Demandas } from "./pages/demandas";
import { Planos } from "./pages/planos";

const PAGES = {
  demandas: <Demandas />,
  planos:   <Planos />,
};

export default function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState("demandas");

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  if (loading) return null;

  if (!session) return <Login onSuccess={(data) => setSession(data.session)} />;

  return (
    <AppLayout session={session} currentPage={currentPage} onNavigate={setCurrentPage}>
      {PAGES[currentPage] ?? <Demandas />}
    </AppLayout>
  );
}
