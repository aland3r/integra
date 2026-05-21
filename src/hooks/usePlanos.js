import { useState, useEffect } from "react";
import { api } from "../lib/apiClient";

export function usePlanos() {
  const [planos, setPlanos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.get("/planos")
      .then((data) => setPlanos(data))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return { planos, loading, error };
}
