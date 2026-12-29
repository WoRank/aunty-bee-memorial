import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

export const api = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export function getToken() {
  return localStorage.getItem("token");
}

export function setSession(token: string, role: string, name: string) {
  localStorage.setItem("token", token);
  localStorage.setItem("role", role);
  localStorage.setItem("name", name);
}

export function clearSession() {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  localStorage.removeItem("name");
}

// Auto-audit admin mutations (POST/PATCH/DELETE under /api/admin/*)
api.interceptors.response.use(
  async (response) => {
    try {
      const cfg = response.config;
      const method = (cfg.method || "").toLowerCase();
      const url = cfg.url || "";
      if (
        ["post", "patch", "put", "delete"].includes(method) &&
        url.startsWith("/api/admin/") &&
        !url.includes("/audit")
      ) {
        const parts = url.replace("/api/admin/", "").split("/").filter(Boolean);
        const entity = parts[0] || "unknown";
        const action =
          method === "post" ? "create" :
          method === "patch" || method === "put" ? "update" : "delete";
        const entityId =
          parts.length > 1 && /^\d+$/.test(parts[1]) ? parts[1] : null;
        api
          .post("/api/admin/audit", {
            action,
            entity,
            entity_id: entityId,
            detail: null,
          })
          .catch(() => {});
      }
    } catch {
      // never break the response on audit failure
    }
    return response;
  },
  (error) => Promise.reject(error)
);
