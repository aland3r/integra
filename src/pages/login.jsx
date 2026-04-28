import { LoginForm } from "../components/auth/LoginForm";

export function Login({ onSuccess }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f4f4f0",
      }}
    >
      <div
        style={{
          backgroundColor: "#fff",
          padding: "40px",
          borderRadius: "12px",
          boxShadow: "0 2px 20px rgba(0,0,0,0.08)",
          width: "100%",
          maxWidth: "380px",
        }}
      >
        <div style={{ marginBottom: "28px" }}>
          <h1 style={{ fontSize: "22px", fontWeight: "600", margin: "0 0 4px" }}>
            INTEGRA
          </h1>
          <p style={{ fontSize: "14px", color: "#888", margin: 0 }}>
            Acesse sua conta para continuar
          </p>
        </div>
        <LoginForm onSuccess={onSuccess} />
      </div>
    </div>
  );
}