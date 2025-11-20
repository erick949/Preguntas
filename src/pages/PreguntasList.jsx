import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { listarPreguntas, eliminarPregunta } from '../api/preguntas'
import './PreguntasList.css' // Importamos los estilos separados

export default function PreguntasList() {
  const [preguntas, setPreguntas] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchPreguntas = async () => {
      try {
        setLoading(true)
        const data = await listarPreguntas()
        setPreguntas(data)
      } catch (e) {
        setError(e.message)
      } finally {
        setLoading(false)
      }
    }

    fetchPreguntas()
  }, [])

  async function handleEliminar(id) {
    if (!confirm('¿Eliminar pregunta?')) return
    try {
      await eliminarPregunta(id)
      setPreguntas(p => p.filter(x => x.id !== id))
    } catch (e) {
      alert('Error: ' + e.message)
    }
  }

  if (loading) return <div className="preguntas-loading">Cargando...</div>
  if (error) return <div className="preguntas-error">Error: {error}</div>

  return (
    <div className="preguntas-container">
      <div className="preguntas-header">
        <h1 className="preguntas-title">Preguntas</h1>
        <Link to="/crear" className="btn-primary">Crear</Link>
      </div>

      <ul className="preguntas-list">
        {preguntas.length === 0 && <li className="pregunta-empty">No hay preguntas</li>}
        {preguntas.map(p => (
          <li key={p.id} className="pregunta-card">
            <div className="pregunta-content">
              <div>
                <Link to={`/${p.id}`} className="pregunta-text">{p.pregunta}</Link>
                <p className="pregunta-opciones">Opciones: {p.opcion1}, {p.opcion2}, {p.opcion3}, {p.opcion4}</p>
              </div>
              <div className="pregunta-actions">
                <Link to={`/${p.id}/editar`} className="btn-secondary">Editar</Link>
                <button onClick={() => handleEliminar(p.id)} className="btn-secondary">Eliminar</button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
