import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";

const BLUE = "#3b7dbf";

function IconInput({ icon, type, value, onChange, placeholder, onKeyDown }) {
  const [focused, setFocused] = useState(false);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        border: `1px solid ${focused ? BLUE : "#ccc"}`,
        borderRadius: "3px",
        backgroundColor: "#fafafa",
        width: "340px",
        height: "40px",
        boxSizing: "border-box",
      }}
    >
      <span style={{ padding: "0 10px", color: "#aaa", display: "flex", alignItems: "center" }}>
        {icon}
      </span>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onKeyDown={onKeyDown}
        style={{
          flex: 1,
          padding: "10px 10px 10px 0",
          border: "none",
          outline: "none",
          fontSize: "13px",
          backgroundColor: "transparent",
          color: "#333",
        }}
      />
    </div>
  );
}

function PersonIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="#aaa">
      <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="#aaa">
      <path d="M18 8h-1V6c0-2.8-2.2-5-5-5S7 3.2 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.7 1.4-3.1 3.1-3.1 1.7 0 3.1 1.4 3.1 3.1v2z" />
    </svg>
  );
}

export function LoginForm({ onSuccess }) {
  const [matricula, setMatricula] = useState("");
  const [password, setPassword] = useState("");
  const { signIn, loading, error } = useAuth();

  async function handleSubmit() {
    if (!matricula || !password) return;
    const data = await signIn(matricula, password);
    if (data) onSuccess(data);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") handleSubmit();
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      <IconInput
        icon={<PersonIcon />}
        type="text"
        value={matricula}
        onChange={(e) => setMatricula(e.target.value)}
        placeholder="Matrícula ou CPF para entrar"
        onKeyDown={handleKeyDown}
      />
      <IconInput
        icon={<LockIcon />}
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Senha"
        onKeyDown={handleKeyDown}
      />
      {error && (
        <p style={{ color: "#c0392b", fontSize: "12px", margin: 0 }}>{error}</p>
      )}
      <button
        type="button"
        onClick={handleSubmit}
        disabled={loading}
        style={{
          width: "100%",
          padding: "11px",
          backgroundColor: loading ? "#7aaedb" : BLUE,
          color: "#fff",
          border: "none",
          borderRadius: "3px",
          fontSize: "14px",
          fontWeight: "500",
          cursor: loading ? "not-allowed" : "pointer",
          marginTop: "6px",
        }}
      >
        {loading ? "Entrando..." : "Entrar"}
      </button>
      <div style={{ display: "flex", flexDirection: "column", gap: "2px", marginTop: "6px" }}>
        <a href="#" style={{ color: BLUE, fontSize: "13px", textDecoration: "none" }}>
          Alterar senha
        </a>
        <a href="#" style={{ color: BLUE, fontSize: "13px", textDecoration: "none" }}>
          Esqueci a senha
        </a>
      </div>
    </div>
  );
}
