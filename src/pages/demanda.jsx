import { useState } from "react";
import { useDemanda } from "../hooks/useDemanda";

const label = { fontWeight: 700, color: "#333", fontSize: "13px" };
const value = { color: "#333", fontSize: "13px" };
const section = { marginBottom: "12px", display: "flex", gap: "6px", flexWrap: "wrap" };

export function DemandaDetalhe({ idDemanda, onBack }) {
  const { demanda, loading, error } = useDemanda(idDemanda);
  const [activeTab, setActiveTab] = useState("demanda");

  if (loading) return <div className="page-content" style={{ color: "#555" }}>Carregando...</div>;
  if (error)   return <div className="page-content" style={{ color: "#c00" }}>Erro: {error}</div>;
  if (!demanda) return null;

  const encerrado = demanda.dhEncerramento
    ? new Date(demanda.dhEncerramento).toLocaleString("pt-BR")
    : null;

  return (
    <>
      <div className="page-content">
        <div className="row">
          <div className="col-xs-12">

            <h2 style={{ color: "#438eb9", fontSize: "26px" }}>Detalhes da Demanda</h2>
            <hr />

            {/* Informações da Demanda */}
            <div style={{ border: "1px solid #ddd", borderRadius: "4px", padding: "12px 16px", marginBottom: "16px", backgroundColor: "#fff" }}>
              <div style={{ marginBottom: "10px" }}>
                <a href="#" style={{ fontWeight: 700, color: "#438eb9", fontSize: "13px" }}>
                  Informações da Demanda Nº {demanda.idDemanda}:
                </a>
              </div>
              <div style={section}>
                <span style={label}>Descrição:</span>
                <span style={value}>{demanda.dsDemanda}</span>
              </div>
              <div style={{ display: "flex", gap: "40px", flexWrap: "wrap" }}>
                <div style={section}>
                  <span style={label}>Função:</span>
                  <span style={value}>{demanda.idFuncao} – {demanda.dsFuncao}</span>
                </div>
                <div style={section}>
                  <span style={label}>Origem:</span>
                  <span style={value}>{demanda.dsTipoOrigemDemanda}</span>
                </div>
                <div style={section}>
                  <span style={label}>Plano:</span>
                  <span style={value}>{demanda.dsPlano}</span>
                </div>
              </div>
            </div>

            {/* Informações do Planejamento */}
            {(demanda.dsObjeto || demanda.dsObjetivo) && (
              <div style={{ border: "1px solid #ddd", borderRadius: "4px", padding: "12px 16px", marginBottom: "16px", backgroundColor: "#fff" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "10px" }}>
                  <a href="#" style={{ fontWeight: 700, color: "#438eb9", fontSize: "13px" }}>
                    Informações do Planejamento:
                  </a>
                  {encerrado && (
                    <a href="#" style={{ fontSize: "12px", color: "#438eb9" }}>
                      Planejamento encerrado em {encerrado}
                    </a>
                  )}
                </div>
                {demanda.dsObjeto && (
                  <div style={section}>
                    <span style={label}>Objeto:</span>
                    <span style={value}>{demanda.dsObjeto}</span>
                  </div>
                )}
                {demanda.dsObjetivo && (
                  <div style={section}>
                    <span style={label}>Objetivo:</span>
                    <span style={value}>{demanda.dsObjetivo}</span>
                  </div>
                )}
              </div>
            )}

            {/* Tabs */}
            <ul className="nav nav-tabs" id="tabDemanda">
              {[["demanda", "Demanda"], ["vinculacoes", "Vinculações"], ["anexos", "Anexos"]].map(([id, label]) => (
                <li key={id} className={activeTab === id ? "active" : ""}>
                  <a onClick={() => setActiveTab(id)}>
                    <h6><strong>{label}</strong></h6>
                  </a>
                </li>
              ))}
            </ul>

            <div className="tab-content padding-top-5 padding-left-0 padding-right-0">
              <div className={`tab-pane margin-top-20 ${activeTab === "demanda" ? "active" : ""}`}>
                <div style={{ border: "1px solid #ddd", borderRadius: "4px", padding: "12px 16px", backgroundColor: "#fff" }}>
                  <a href="#" style={{ color: "#438eb9", fontSize: "13px" }}>Demanda</a>
                </div>
              </div>
              <div className={`tab-pane margin-top-20 ${activeTab === "vinculacoes" ? "active" : ""}`}>
                <div style={{ border: "1px solid #ddd", padding: "12px 16px", color: "#777", fontSize: "13px" }}>
                  Nenhuma vinculação encontrada
                </div>
              </div>
              <div className={`tab-pane margin-top-20 ${activeTab === "anexos" ? "active" : ""}`}>
                <div style={{ border: "1px solid #ddd", padding: "12px 16px", color: "#777", fontSize: "13px" }}>
                  Nenhum anexo encontrado
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}
