export const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3333'

export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init?.headers },
  })
  if (!response.ok) {
    throw new Error(`Erro ${response.status} em ${path}`)
  }
  return response.json() as Promise<T>
}

export async function checkApi(): Promise<boolean> {
  try {
    const response = await fetch(`${API_URL}/health`)
    return response.ok
  } catch {
    return false
  }
}
