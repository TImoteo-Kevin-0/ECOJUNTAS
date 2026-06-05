import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './App.css'

// Auth
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'

// App Layout & Pages
import AppLayout from './components/AppLayout'
import Home from './pages/app/Home'
import Leccion from './pages/app/Leccion'
import Horario from './pages/app/Horario'
import Perfil from './pages/app/Perfil'

// Landing
import Landing from './pages/Landing'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rutas Públicas */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Rutas Privadas / Internas (Bajo Layout de App) */}
        <Route path="/app" element={<AppLayout />}>
          {/* Redirección automática de /app a /app/home */}
          <Route index element={<Navigate to="home" replace />} />
          <Route path="home" element={<Home />} />
          <Route path="leccion" element={<Leccion />} />
          <Route path="horario" element={<Horario />} />
          <Route path="perfil" element={<Perfil />} />
        </Route>

        {/* Redirección de cualquier otra ruta inválida */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App