export type Produto = {
  id: string;
  nome: string;
  marca: string;
};

const BASE_URL = process.env.NEXT_PUBLIC_MOCKAPI_URL?.replace(/\/$/, "");

function endpoint(path = "") {
  if (!BASE_URL) throw new Error("Configure NEXT_PUBLIC_MOCKAPI_URL no arquivo .env.local.");
  return `${BASE_URL}/produtos${path}`;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(endpoint(path), {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
    cache: "no-store"
  });

  if (!response.ok) {
    const message = await response.text().catch(() => "");
    throw new Error(message || `Erro na API (${response.status}).`);
  }

  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

export const produtosApi = {
  listar: () => request<Produto[]>(""),
  criar: (data: Omit<Produto, "id">) =>
    request<Produto>("", { method: "POST", body: JSON.stringify(data) }),
  atualizar: (id: string, data: Omit<Produto, "id">) =>
    request<Produto>(`/${encodeURIComponent(id)}`, { method: "PUT", body: JSON.stringify(data) }),
  excluir: (id: string) =>
    request<void>(`/${encodeURIComponent(id)}`, { method: "DELETE" })
};
