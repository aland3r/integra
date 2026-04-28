import { useState } from "react";
import { UserMenu } from "./UserMenu";

function IntegraLogo() {
  return (
    <img src="/logo_integra.png" alt="INTEGRA" style={{ height: "52px", display: "block", float: "left" }} />
  );
}

function TcePrIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 58 55" fill="none" style={{ flexShrink: 0 }}>
      <polygon points="4,12 4,43 29,55 29,0" fill="#1a5c9a" />
      <polygon points="4,12 29,0 54,20 29,28" fill="#4a9fd4" />
      <polygon points="4,43 29,55 54,35 29,28" fill="#1e6db5" />
      <polygon points="29,28 54,20 54,35" fill="#70c0e8" />
    </svg>
  );
}

const NAV_ITEMS = [
  { id: "tcepr",          label: "TCEPR",                  icon: <TcePrIcon /> },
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
            <a href="/" className="navbar-brand">
              <IntegraLogo />
            </a>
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
                    <span className="menu-icon">{item.icon}</span>
                    <span className="menu-text">{item.label}</span>
                    {currentPage === item.id && <b className="arrow" />}
                  </a>
                </li>
              ))}
            </ul>
            <div
              className="sidebar-toggle sidebar-collapse"
              id="sidebar-collapse"
              onClick={() => setCollapsed(true)}
            >
              «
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
