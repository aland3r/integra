import { usePlanos } from "../hooks/usePlanos";

const BORDER = "1px solid rgb(54, 114, 148)";

function FilterIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" style={{ opacity: 0.75, marginLeft: "4px", flexShrink: 0 }}>
      <path d="M7 10l5 5 5-5z" />
    </svg>
  );
}

function AcoesIcons() {
  return (
    <div style={{ display: "flex", gap: "8px", justifyContent: "center" }}>
      <i className="fa fa-eye"       style={{ color: "#438eb9", cursor: "pointer", fontSize: "14px" }} title="Visualizar" />
      <i className="fa fa-arrows"    style={{ color: "#438eb9", cursor: "pointer", fontSize: "14px" }} title="Mover" />
      <i className="fa fa-paperclip" style={{ color: "#438eb9", cursor: "pointer", fontSize: "14px" }} title="Anexos" />
    </div>
  );
}

const thBase = {
  backgroundColor: "#438eb9",
  color: "#fff",
  border: BORDER,
  padding: "8px 8px",
  fontWeight: "700",
  fontSize: "12px",
  verticalAlign: "middle",
};

const tdBase = {
  border: BORDER,
  padding: "8px 8px",
  verticalAlign: "top",
};

export function Planos() {
  const { planos, loading, error } = usePlanos();

  return (
    <>
      <div className="breadcrumbs" id="breadcrumbs">
        <i className="fa fa-home" style={{ fontSize: "22px", color: "#777", minWidth: "30px", textAlign: "center" }} />
        <ul className="breadcrumb">
          <li><a href="#">Inicio</a></li>
          <li className="active">Planos de Fiscalização</li>
        </ul>
      </div>

      <div className="page-content">
        <div className="row">
          <div className="col-xs-12">
            <h2 style={{ color: "#438eb9" }}>Planos de Fiscalização</h2>

            {error && (
              <p style={{ color: "#c00" }}>Erro ao carregar dados: {error}</p>
            )}

            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={{ ...thBase, width: "10%", textAlign: "center", cursor: "pointer" }}>
                    <span style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>Exercício<FilterIcon /></span>
                  </th>
                  <th style={{ ...thBase, width: "40%", textAlign: "left", cursor: "pointer" }}>
                    <span style={{ display: "flex", alignItems: "center" }}>Título<FilterIcon /></span>
                  </th>
                  <th style={{ ...thBase, width: "40%", textAlign: "left", cursor: "pointer" }}>
                    <span style={{ display: "flex", alignItems: "center" }}>Diretrizes Por Função<FilterIcon /></span>
                  </th>
                  <th style={{ ...thBase, width: "10%", textAlign: "center", cursor: "default" }}>
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={4} style={{ ...tdBase, textAlign: "center", color: "#555" }}>
                      Carregando...
                    </td>
                  </tr>
                ) : planos.length === 0 ? (
                  <tr>
                    <td colSpan={4} style={{ ...tdBase, textAlign: "center", color: "#555" }}>
                      Nenhum registro encontrado
                    </td>
                  </tr>
                ) : (
                  planos.map((row) => (
                    <tr key={row.idPlano}>
                      <td style={{ ...tdBase, textAlign: "center", verticalAlign: "middle" }}>
                        {row.anoExercicio}
                      </td>
                      <td style={{ ...tdBase }}>
                        <a href="#" style={{ color: "#438eb9" }}>{row.dsPlano}</a>
                      </td>
                      <td style={{ ...tdBase }}>
                        {/* diretrizes virão de tabela relacionada */}
                      </td>
                      <td style={{ ...tdBase, textAlign: "center", verticalAlign: "middle" }}>
                        <AcoesIcons />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>

          </div>
        </div>
      </div>
    </>
  );
}
