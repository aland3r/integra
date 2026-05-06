import { useState, useEffect } from "react";
import { supabase } from "../lib/supabaseClient";

export function useDemandas() {
  const [ativas, setAtivas] = useState([]);
  const [concluidas, setConcluidas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchAll() {
      const [{ data: demandas, error: errD }, { data: grupos, error: errG }] = await Promise.all([
        supabase
          .from("Demanda")
          .select("*, Funcao(dsFuncao), TipoOrigemDemanda(dsTipoOrigemDemanda)")
          .is("dthrExclusao", null)
          .order("idDemanda", { ascending: false }),
        supabase.from("Grupo").select("idGrupo, dsGrupo"),
      ]);

      if (errD) { setError(errD.message); setLoading(false); return; }

      console.log("Grupo data:", grupos, "Grupo error:", errG);

      const grupoMap = Object.fromEntries(
        (grupos ?? []).map((g) => [g.idGrupo, g.dsGrupo])
      );
      console.log("grupoMap:", grupoMap);
      console.log("idEquipeResponsavel samples:", (demandas ?? []).slice(0, 3).map(d => d.idEquipeResponsavel));

      const rows = (demandas ?? []).map((d) => ({
        ...d,
        dsGrupo: grupoMap[d.idEquipeResponsavel] ?? "",
      }));

      setAtivas(rows.filter((d) => !d.dtConclusao));
      setConcluidas(rows.filter((d) => !!d.dtConclusao));
      setLoading(false);
    }

    fetchAll();
  }, []);

  return { ativas, concluidas, loading, error };
}
