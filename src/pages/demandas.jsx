import { useState } from "react";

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

function DemandaGrid({ title }) {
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
            <tr>
              <td
                colSpan={COLUMNS.length}
                style={{
                  padding: "8px 4px",
                  textAlign: "center",
                  color: "#555",
                  border: "1px solid #ddd",
                }}
              >
                Nenhum registro encontrado
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function Demandas() {
  const [activeTab, setActiveTab] = useState("minhas");

  return (
    <>
      {/* breadcrumbs */}
      <div className="breadcrumbs" id="breadcrumbs">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="#777" style={{ flexShrink: 0 }}>
          <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
        </svg>
        <ul className="breadcrumb">
          <li><a href="#">Inicio</a></li>
          <li className="active">Demandas</li>
        </ul>
      </div>

      {/* page-content */}
      <div className="page-content">
        <div className="row">
          <div className="col-xs-12">

            {/* Title */}
            <div className="row">
              <div className="col-xs-12">
                <h2>Demandas de Fiscalização</h2>
                <hr />
              </div>
            </div>

            {/* Button row */}
            <div id="GridDemandas" className="tab-pane">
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

            {/* Nav tabs */}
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

            {/* Tab content */}
            <div className="tab-content padding-top-5 padding-left-0 padding-right-0">
              <div
                id="gridMinhasDemandas"
                className={`tab-pane margin-top-20 ${activeTab === "minhas" ? "active" : ""}`}
              >
                <DemandaGrid title="Demandas" />
              </div>
              <div
                id="gridDemaisDemandas"
                className={`tab-pane margin-top-20 ${activeTab === "demais" ? "active" : ""}`}
              >
                <DemandaGrid title="Demais Demandas" />
              </div>
              <div
                id="gridDemandasConcluidas"
                className={`tab-pane margin-top-20 ${activeTab === "concluidas" ? "active" : ""}`}
              >
                <DemandaGrid title="Demandas Concluídas" />
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}
