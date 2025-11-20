const BASE_URL = 'http://127.0.0.1:8000/api/preguntas/'
                
async function request(path = '', options = {}) {
  const res = await fetch(BASE_URL + path, {
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    ...options
  })
  if (!res.ok) {
    const text = await res.text()
    throw new Error(`HTTP ${res.status}: ${text}`)
  }
  const text = await res.text()
try {
  return text ? JSON.parse(text) : null
} catch {
  return text
}

}

export const listarPreguntas = () => request('')
export const crearPregunta = (data) => request('crear/', { method: 'POST', body: JSON.stringify(data) })
export const obtenerPregunta = (id) => request(`${id}/`)
export const actualizarPregunta = (id, data) => request(`${id}/actualizar/`, { method: 'PUT', body: JSON.stringify(data) })
export const eliminarPregunta = (id) => request(`${id}/eliminar/`, { method: 'DELETE' })
