import { useState, useEffect } from "react";
import { api } from "../lib/apiClient";

export function useDemanda(id) {
  const [demanda, setDemanda] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    api.get(`/demandas/${id}`)
      .then((data) => { setDemanda(data); setLoading(false); })
      .catch((e) => { setError(e.message); setLoading(false); });
  }, [id]);

  return { demanda, loading, error };
}
