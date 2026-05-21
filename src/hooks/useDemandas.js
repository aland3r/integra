import { useState, useEffect } from "react";
import { api } from "../lib/apiClient";

export function useDemandas() {
  const [ativas, setAtivas] = useState([]);
  const [concluidas, setConcluidas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchAll() {
      try {
        const [demandas, grupos] = await Promise.all([
          api.get("/demandas"),
          api.get("/grupos"),
        ]);

        const grupoMap = Object.fromEntries(grupos.map((g) => [g.idGrupo, g.dsGrupo]));

        const rows = demandas.map((d) => ({
          ...d,
          dsGrupo: grupoMap[d.idEquipeResponsavel] ?? "",
          Funcao: { dsFuncao: d.dsFuncao },
          TipoOrigemDemanda: { dsTipoOrigemDemanda: d.dsTipoOrigemDemanda },
        }));

        setAtivas(rows.filter((d) => !d.dtConclusao));
        setConcluidas(rows.filter((d) => !!d.dtConclusao));
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }

    fetchAll();
  }, []);

  return { ativas, concluidas, loading, error };
}
