import { Outlet } from 'react-router-dom'
import BottomNav from './BottomNav'

function AppLayout() {
  return (
    <div className="app-container">
      {/* Contenido principal de la página actual */}
      <main className="app-main-content">
        <Outlet />
      </main>

      {/* Menú de navegación inferior */}
      <BottomNav />
    </div>
  )
}

export default AppLayout
