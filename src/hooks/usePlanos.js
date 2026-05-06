import { useState, useEffect } from "react";
import { supabase } from "../lib/supabaseClient";

export function usePlanos() {
  const [planos, setPlanos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    supabase
      .from("Plano")
      .select("*")
      .order("anoExercicio", { ascending: false })
      .then(({ data, error }) => {
        if (error) setError(error.message);
        else setPlanos(data ?? []);
        setLoading(false);
      });
  }, []);

  return { planos, loading, error };
}
