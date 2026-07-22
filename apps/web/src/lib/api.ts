const API_URL = import.meta.env.VITE_API_URL

   export async function apiFetch(path: string, options?: RequestInit) {
     const res = await fetch(`${API_URL}${path}`, options)
     if (!res.ok) throw new Response('API request failed', { status: res.status })
     return res.json()
   }