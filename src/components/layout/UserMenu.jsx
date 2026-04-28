import { useState, useRef, useEffect } from "react";
import { supabase } from "../../lib/supabaseClient";

export function UserMenu({ session }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const userName = session?.user?.email
    ?.split("@")[0]
    ?.replace(/\./g, " ")
    ?.toUpperCase() ?? "";

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  async function handleSignOut() {
    await supabase.auth.signOut();
  }

  return (
    <li className="light-blue" ref={dropdownRef} style={{ position: "relative" }}>
      <a
        onClick={() => setDropdownOpen((o) => !o)}
        style={{ cursor: "pointer", padding: "10px 15px" }}
        className="dropdown-toggle"
        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "rgb(238, 238, 238)"}
        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = ""}
      >
        <img
          className="navbarUser nav-user-photo"
          src="/avatar2.png"
          alt="avatar"
          style={{ width: "32px", height: "32px", borderRadius: "50%", objectFit: "cover", border: "2px solid rgb(51, 122, 183)" }}
        />
        <label
          className="user-info"
          style={{ maxWidth: "500px", cursor: "pointer" }}
          id="lblNomeUsuario"
        >
          {userName} - Gestor de Demandas{" "}
          <small>TRIBUNAL DE CONTAS DO ESTADO DO PARANÁ</small>
        </label>
        <i className="fa fa-caret-down" style={{ color: "#cce0f0", marginLeft: "4px" }} />
      </a>

      {dropdownOpen && (
        <ul className="dropdown-menu dropdown-menu-right" style={{
          position: "absolute",
          right: 0,
          top: "100%",
          backgroundColor: "#fff",
          border: "1px solid #ccc",
          borderRadius: "4px",
          boxShadow: "0 4px 8px rgba(0,0,0,0.15)",
          listStyle: "none",
          padding: "4px 0",
          margin: 0,
          minWidth: "160px",
          zIndex: 1050,
        }}>
          <li>
            <a
              onClick={handleSignOut}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "8px 16px",
                color: "#333",
                cursor: "pointer",
                fontSize: "13px",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#f5f5f5"}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = ""}
            >
              <i className="fa fa-power-off" style={{ color: "#888" }} />
              Sair
            </a>
          </li>
        </ul>
      )}
    </li>
  );
}
