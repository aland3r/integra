import { useState } from "react";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";
import { useAuth } from "../../hooks/useAuth";

export function LoginForm({ onSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { signIn, loading, error } = useAuth();

  async function handleSubmit() {
    if (!email || !password) return;
    const data = await signIn(email, password);
    if (data) onSuccess(data);
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <Input
        label="E-mail"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="seu@email.com"
      />
      <Input
        label="Senha"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="••••••••"
      />
      {error && (
        <p style={{ color: "#c0392b", fontSize: "13px", margin: 0 }}>
          {error}
        </p>
      )}
      <Button type="button" onClick={handleSubmit} disabled={loading}>
        {loading ? "Entrando..." : "Entrar"}
      </Button>
    </div>
  );
}