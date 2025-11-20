import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'


import { obtenerPregunta } from '../api/preguntas'

export default function PreguntaDetail() {
  const { id } = useParams()
  const [preg, setPreg] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    obtenerPregunta(id)
      .then(d => setPreg(d))
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <div className="p-6">Cargando...</div>
  if (error) return <div className="p-6">Error: {error}</div>
  if (!preg) return <div className="p-6">No encontrada</div>

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-semibold">{preg.pregunta}</h1>
        <Link to={`/${preg.id}/editar`} className="px-3 py-1 border rounded">Editar</Link>
      </div>
      <ul className="mb-4">
        <li>1. {preg.opcion1}</li>
        <li>2. {preg.opcion2}</li>
        <li>3. {preg.opcion3}</li>
        <li>4. {preg.opcion4}</li>
      </ul>
      <p className="text-green-700 font-semibold">Respuesta correcta: {preg.respuesta}</p>
      <pre className="mt-4 bg-gray-100 p-3 rounded text-sm overflow-auto">{JSON.stringify(preg, null, 2)}</pre>
    </div>
  )
}
