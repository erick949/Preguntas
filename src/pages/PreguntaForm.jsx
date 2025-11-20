import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { crearPregunta, obtenerPregunta, actualizarPregunta } from '../api/preguntas'
import './PreguntaForm.css' // Importamos los estilos

export default function PreguntaForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = Boolean(id)
  const [form, setForm] = useState({
    pregunta: '',
    opcion1: '',
    opcion2: '',
    opcion3: '',
    opcion4: '',
    respuesta: ''
  })
  const [loading, setLoading] = useState(isEdit)
  const [_, setError]  = useState(null)

  useEffect(() => {
    if (!isEdit) return
    obtenerPregunta(id)
      .then(data => setForm({
        pregunta: data.pregunta || '',
        opcion1: data.opcion1 || '',
        opcion2: data.opcion2 || '',
        opcion3: data.opcion3 || '',
        opcion4: data.opcion4 || '',
        respuesta: data.respuesta || ''
      }))
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [id])

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      if (isEdit) await actualizarPregunta(id, form)
      else await crearPregunta(form)
      navigate('/')
    } catch (e) {
      alert('Error: ' + e.message)
    }
  }

  return (
    <div className="pregunta-form-container">
      <div className="pregunta-form-card">
        <h2 className="pregunta-form-title">{isEdit ? 'Editar Pregunta' : 'Crear Pregunta'}</h2>

        {loading ? (
          <div className="pregunta-form-loading">Cargando...</div>
        ) : (
          <form onSubmit={handleSubmit} className="pregunta-form">
            {['pregunta','opcion1','opcion2','opcion3','opcion4','respuesta'].map((field, idx) => (
              <div className="pregunta-form-field" key={idx}>
                <label>{field.replace('opcion','Opción ')}</label>
                <input
                  type="text"
                  value={form[field]}
                  onChange={e => setForm({ ...form, [field]: e.target.value })}
                  placeholder={`Ingresa ${field}`}
                  required
                />
              </div>
            ))}

            <div className="pregunta-form-buttons">
              <button type="submit" className="btn-primary">Guardar</button>
              <button type="button" onClick={() => navigate(-1)} className="btn-secondary">Cancelar</button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
