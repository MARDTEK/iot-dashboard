import axios from 'axios'


// En desarrollo, gracias al proxy de Vite, podemos usar rutas relativas: /api/...
// En producción, reemplace BASE_URL por su dominio/backend.
const api = axios.create({
baseURL: '/api',
timeout: 10000,
})


// src/lib/api.js
export async function fetchSensorData(limit = 50) {
  const res = await fetch(`/api/data?limit=${limit}`)
  if (!res.ok) throw new Error('Error al obtener datos')
  return res.json()
}
