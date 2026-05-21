import { useEffect, useState } from "react";
import { api } from "./lib/apiClient";
import { Login } from "./pages/Login";
import { AppLayout } from "./components/layout/AppLayout";
import { Demandas } from "./pages/demandas";
import { Planos } from "./pages/planos";

const PAGES = {
  demandas: <Demandas />,
  planos:   <Planos />,
};

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState("demandas");

  useEffect(() => {
    setUser(api.getStoredUser());
    setLoading(false);
  }, []);

  if (loading) return null;

  if (!user) return <Login onSuccess={(data) => setUser({ matricula: data.matricula })} />;

  return (
    <AppLayout session={user} currentPage={currentPage} onNavigate={setCurrentPage}>
      {PAGES[currentPage] ?? <Demandas />}
    </AppLayout>
  );
}
