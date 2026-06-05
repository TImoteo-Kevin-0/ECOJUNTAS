import arbol from '../assets/arbol-cuidador.webp'
import { useNavigate } from 'react-router-dom'

function Landing() {
  const navigate = useNavigate()

  return (
    <div className="landing-container">
      {/* Cabecera / Bienvenida */}
      <header className="landing-header">
        <h1 className="landing-title">ECOJUNTAS</h1>
        <p className="landing-subtitle">¡Bienvenido, juntos cuidemos el planeta!</p>
      </header>

      {/* Ilustración del Árbol (Hero) */}
      <div className="landing-hero">
        <img className="landing-tree-img" src={arbol} alt="Árbol Cuidador" />
      </div>

      {/* Información del Proyecto: Visión y Misión */}
      <div className="landing-info-section">
        <div className="info-card">
          <h3>Visión</h3>
          <p>La empresa es líder de la sostenibilidad, inspirando el cambio ambiental en la comunidad.</p>
        </div>

        <div className="info-card">
          <h3>Misión</h3>
          <p>Impulsar iniciativas comunitarias y educativas para preservar nuestro ecosistema.</p>
        </div>
      </div>

      {/* Acciones principales fijadas abajo en la jerarquía */}
      <div className="landing-actions">
        {/* Registro e Inicio de Sesión */}
        <div className="auth-row">
          <button className="btn btn-primary" onClick={() => navigate('/register')}>
            Regístrate
          </button>
          <button className="btn btn-outline" onClick={() => navigate('/login')}>
            Inicia sesión
          </button>
        </div>

        {/* Acceso Rápido (Grandes y Anchos) */}
        <div className="quick-access-box" style={{ background: 'transparent', border: 'none', padding: 0 }}>
          <p className="quick-access-title" style={{ fontSize: '13px', color: 'var(--text)', fontWeight: '600', marginBottom: '12px' }}>Acceso rápido (Rutas):</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', width: '100%' }}>
            <button className="btn btn-outline" onClick={() => navigate('/app/home')}>Inicio</button>
            <button className="btn btn-outline" onClick={() => navigate('/app/leccion')}>Lecciones</button>
            <button className="btn btn-outline" onClick={() => navigate('/app/horario')}>Horarios</button>
            <button className="btn btn-outline" onClick={() => navigate('/app/perfil')}>Perfil</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Landing
