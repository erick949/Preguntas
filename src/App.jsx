import './App.css'
import React from 'react'
import PreguntasList from './pages/PreguntasList'
import PreguntaForm from './pages/PreguntaForm'
import PreguntaDetail from './pages/PreguntaDetail'
import { Link, Route, Routes } from 'react-router-dom'

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-4xl mx-auto p-4 flex justify-between items-center">
         
          <nav>
            <Link to="/" className="mr-3">Inicio</Link>
            <Link to="/crear">Crear</Link>
          </nav>
        </div>
      </header>

      <main className="py-6 max-w-4xl mx-auto">
        <Routes>
          <Route path="/" element={<PreguntasList />} />
          <Route path="/crear" element={<PreguntaForm />} />
          <Route path="/:id/editar" element={<PreguntaForm />} />
          <Route path="/:id" element={<PreguntaDetail />} />
        </Routes>

      </main>
    </div>
  )
}

export default App
