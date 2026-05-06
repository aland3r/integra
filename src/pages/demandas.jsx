import { useState } from "react";
import { useDemandas } from "../hooks/useDemandas";

const COLUMNS = [
  "Unidade", "Nº", "Criada em", "Função", "Descrição",
  "Origem", "Exercício", "Situação", "Responsáveis", "Ações",
];

function FilterIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" style={{ opacity: 0.75, marginLeft: "2px" }}>
      <path d="M7 10l5 5 5-5z" />
    </svg>
  );
}

function situacao(row) {
  if (row.dtConclusao) return "Concluída";
  return "Em andamento";
}

function DemandaRow({ row }) {
  const td = { padding: "8px 4px", border: "1px solid #ddd", fontSize: "11px", fontWeight: 300 };
  return (
    <tr>
      <td style={td}>{row.dsGrupo}</td>
      <td style={td}>{row.idDemanda}</td>
      <td style={{ ...td, whiteSpace: "nowrap" }}>{""}</td>
      <td style={td}>{row.Funcao?.dsFuncao ?? ""}</td>
      <td style={td}>{row.dsDemanda}</td>
      <td style={td}>{row.TipoOrigemDemanda?.dsTipoOrigemDemanda ?? ""}</td>
      <td style={td}>{row.nrAnoExercicio}</td>
      <td style={td}>{situacao(row)}</td>
      <td style={td}>{row.nmResponsaveis}</td>
      <td style={{ ...td, textAlign: "center" }}>
        <div style={{ display: "flex", gap: "6px", justifyContent: "center" }}>
          <i className="fa fa-eye"    style={{ color: "#438eb9", cursor: "pointer", fontSize: "13px" }} title="Visualizar" />
          <i className="fa fa-pencil" style={{ color: "#438eb9", cursor: "pointer", fontSize: "13px" }} title="Editar" />
          <i className="fa fa-trash"  style={{ color: "#438eb9", cursor: "pointer", fontSize: "13px" }} title="Excluir" />
        </div>
      </td>
    </tr>
  );
}

function DemandaGrid({ title, rows, loading }) {
  return (
    <div className="panel panel-default">
      <div className="panel-heading">
        <h2 className="panel-title">{title}</h2>
      </div>
      <div className="panel-body" style={{ padding: 0 }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px" }}>
          <thead>
            <tr>
              {COLUMNS.map((col) => (
                <th
                  key={col}
                  style={{
                    backgroundColor: "#438eb9",
                    color: "#fff",
                    border: "1px solid #367294",
                    padding: "8px 30px 8px 4px",
                    fontWeight: "700",
                    fontSize: "12px",
                    textAlign: "left",
                    verticalAlign: "middle",
                    cursor: col !== "Ações" ? "pointer" : "default",
                    whiteSpace: "nowrap",
                  }}
                >
                  <span style={{ display: "flex", alignItems: "center" }}>
                    {col}
                    {col !== "Ações" && <FilterIcon />}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={COLUMNS.length} style={{ padding: "8px 4px", textAlign: "center", color: "#555", border: "1px solid #ddd" }}>
                  Carregando...
                </td>
              </tr>
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan={COLUMNS.length} style={{ padding: "8px 4px", textAlign: "center", color: "#555", border: "1px solid #ddd" }}>
                  Nenhum registro encontrado
                </td>
              </tr>
            ) : (
              rows.map((row) => <DemandaRow key={row.idDemanda} row={row} />)
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function Demandas() {
  const [activeTab, setActiveTab] = useState("minhas");
  const { ativas, concluidas, loading } = useDemandas();

  return (
    <>
      <div className="breadcrumbs" id="breadcrumbs">
        <i className="fa fa-home" style={{ fontSize: "22px", color: "#777", minWidth: "30px", textAlign: "center" }} />
        <ul className="breadcrumb">
          <li><a href="#">Inicio</a></li>
          <li className="active">Demandas</li>
        </ul>
      </div>

      <div className="page-content">
        <div className="row">
          <div className="col-xs-12">

            <div className="row">
              <div className="col-xs-12">
                <h2>Demandas de Fiscalização</h2>
                <hr />
              </div>
            </div>

            <div id="GridDemandas">
              <div className="row">
                <div className="col-xs-12" style={{ marginBottom: "30px" }}>
                  <a href="#">
                    <button
                      id="btnNovaDemanda"
                      type="button"
                      className="btn btn-sm btn-primary pull-left"
                    >
                      + Nova Demanda
                    </button>
                  </a>
                </div>
                <br />
              </div>
            </div>

            <hr />

            <ul className="nav nav-tabs" id="myTab">
              <li className={activeTab === "minhas" ? "active" : ""}>
                <a onClick={() => setActiveTab("minhas")} id="aGridMinhasDemandas">
                  <h6><strong>Minhas Demandas</strong></h6>
                </a>
              </li>
              <li className={activeTab === "concluidas" ? "active" : ""}>
                <a onClick={() => setActiveTab("concluidas")} id="aGridDemandasConcluidas">
                  <h6><strong>Minhas Demandas Concluídas</strong></h6>
                </a>
              </li>
              <li className={activeTab === "demais" ? "active" : ""}>
                <a onClick={() => setActiveTab("demais")} id="aGridDemaisDemandas">
                  <h6><strong>Demais Demandas</strong></h6>
                </a>
              </li>
            </ul>

            <div className="tab-content padding-top-5 padding-left-0 padding-right-0">
              <div
                id="gridMinhasDemandas"
                className={`tab-pane margin-top-20 ${activeTab === "minhas" ? "active" : ""}`}
              >
                <DemandaGrid title="Demandas" rows={ativas} loading={loading} />
              </div>
              <div
                id="gridDemaisDemandas"
                className={`tab-pane margin-top-20 ${activeTab === "demais" ? "active" : ""}`}
              >
                <DemandaGrid title="Demais Demandas" rows={[]} loading={false} />
              </div>
              <div
                id="gridDemandasConcluidas"
                className={`tab-pane margin-top-20 ${activeTab === "concluidas" ? "active" : ""}`}
              >
                <DemandaGrid title="Demandas Concluídas" rows={concluidas} loading={loading} />
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}
