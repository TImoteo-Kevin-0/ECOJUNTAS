import { NavLink } from 'react-router-dom'

function BottomNav() {
  return (
    <nav className="bottom-nav">
      <NavLink 
        to="/app/home" 
        className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}
      >
        <i className="bi bi-house-door-fill nav-icon"></i>
        <span className="nav-label">Inicio</span>
      </NavLink>

      <NavLink 
        to="/app/leccion" 
        className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}
      >
        <i className="bi bi-book-fill nav-icon"></i>
        <span className="nav-label">Lecciones</span>
      </NavLink>

      <NavLink 
        to="/app/horario" 
        className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}
      >
        <i className="bi bi-calendar3 nav-icon"></i>
        <span className="nav-label">Horarios</span>
      </NavLink>

      <NavLink 
        to="/app/perfil" 
        className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}
      >
        <i className="bi bi-person-fill nav-icon"></i>
        <span className="nav-label">Perfil</span>
      </NavLink>
    </nav>
  )
}

export default BottomNav