const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

function getToken() {
  return sessionStorage.getItem("integra_token");
}

async function apiFetch(path, options = {}) {
  const token = getToken();
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error(err.detail ?? "Erro na requisição");
  }
  return res.json();
}

export const api = {
  async login(matricula, senha) {
    const data = await apiFetch("/auth/login", {
      method: "POST",
      body: JSON.stringify({ matricula, senha }),
    });
    sessionStorage.setItem("integra_token", data.token);
    return data;
  },

  logout() {
    sessionStorage.removeItem("integra_token");
  },

  get(path) {
    return apiFetch(path);
  },

  getStoredUser() {
    const token = getToken();
    if (!token) return null;
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      if (payload.exp * 1000 < Date.now()) {
        sessionStorage.removeItem("integra_token");
        return null;
      }
      return { matricula: payload.sub };
    } catch {
      return null;
    }
  },
};
