import { useState } from "react";
import { UserMenu } from "./UserMenu";

const PAGE_BREADCRUMBS = {
  demandas: "Demandas",
  planos:   "Planos de Fiscalização",
};

function IntegraLogo() {
  return (
    <a
      href="/"
      style={{
        display: "block",
        width: "167px",
        height: "52px",
        marginTop: "1.667px",
        backgroundImage: "url('/logo_integra.png')",
        backgroundRepeat: "no-repeat",
        backgroundSize: "contain",
        backgroundPosition: "center left",
      }}
    />
  );
}

const NAV_ITEMS = [
  { id: "tcepr",          label: null,                     icon: <img src="/logo_TCEpequenoCinza.png" alt="TCEPR" style={{ width: "84px", height: "29px", display: "block" }} /> },
  { id: "planos",         label: "Planos de Fiscalização", icon: <i className="fa fa-book" /> },
  { id: "demandas",       label: "Demandas",               icon: <i className="fa fa-inbox" /> },
  { id: "acordao",        label: "Acórdão",                icon: <i className="fa fa-balance-scale" /> },
  { id: "planos-monit",   label: "Planos de Monit.",       icon: <i className="fa fa-clipboard" /> },
  { id: "demandas-monit", label: "Demandas Monit.",        icon: <i className="fa fa-tasks" /> },
];

export function AppLayout({ session, currentPage, onNavigate, children }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <>
      {/* navbarTC */}
      <div id="navbarTC" className="navbarTC navbar-default">
        <div className="navbar-container" id="navbar-container">
          <div className="navbar-header pull-left">
            <IntegraLogo />
          </div>
          <div className="navbar-buttons navbar-header pull-right" role="navigation" id="navbarUsuario">
            <ul className="nav">
              <UserMenu session={session} />
            </ul>
          </div>
        </div>
      </div>

      {/* main-container */}
      <div className="main-container" id="main-container">
        {/* sidebar */}
        {!collapsed && (
          <div id="sidebar" className="sidebar responsive">
            <ul className="nav nav-list" style={{ top: "0px" }}>
              {NAV_ITEMS.map((item) => (
                <li
                  key={item.id}
                  className={currentPage === item.id ? "active" : ""}
                >
                  <a onClick={() => onNavigate(item.id)}>
                    {item.label === null ? item.icon : (
                      <>
                        <span className="menu-icon">{item.icon}</span>
                        <span className="menu-text">{item.label}</span>
                      </>
                    )}
                  </a>
                  <b className="arrow" />
                </li>
              ))}
            </ul>
            <div
              className="sidebar-toggle sidebar-collapse"
              id="sidebar-collapse"
              onClick={() => setCollapsed(true)}
            >
              <i className="fa fa-angle-double-left" />
            </div>
          </div>
        )}

        {collapsed && (
          <div
            className="sidebar-toggle"
            style={{ writingMode: "vertical-rl", padding: "8px 4px" }}
            onClick={() => setCollapsed(false)}
          >
            »
          </div>
        )}

        {/* main-content */}
        <div className="main-content">
          <div className="main-content-inner">
            <div className="breadcrumbs" id="breadcrumbs">
              <i className="fa fa-home" style={{ fontSize: "22px", color: "#333", minWidth: "30px", textAlign: "center" }} />
              <ul className="breadcrumb">
                <li><a href="#">Inicio</a></li>
                {PAGE_BREADCRUMBS[currentPage] && (
                  <li className="active">{PAGE_BREADCRUMBS[currentPage]}</li>
                )}
              </ul>
            </div>
            {children}
          </div>

          {/* footer */}
          <div className="footer">
            <div className="footer-inner">
              <div className="footer-content">
                <span className="bigger-120">
                  <span className="blue bolder">Tribunal de Contas do Estado do Paraná</span>
                  {" "}- Sistema Integra - 2026 ©
                </span>
                <br />
                <span className="smaller-90">
                  <span className="blue">Versão: </span> 2026.3.4.1
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
