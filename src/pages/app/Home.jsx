import Novedades from '../../components/Novedades.jsx'

const lecciones = [
  { id: 1, icon: '♻️', titulo: 'Reciclaje básico', progreso: 100, color: '#0F6E56', bg: '#E1F5EE' },
  { id: 2, icon: '💧', titulo: 'Cuidado del agua', progreso: 60, color: '#185FA5', bg: '#E6F1FB' },
  { id: 3, icon: '🌳', titulo: 'Reforestación', progreso: 20, color: '#3B6D11', bg: '#EAF3DE' },
  { id: 4, icon: '☀️', titulo: 'Energía solar', progreso: 0, color: '#854F0B', bg: '#FAEEDA' },
]

const actividades = [
  { icon: '✅', texto: 'Completaste "Reciclaje básico"', tiempo: 'Hace 2h', color: '#0F6E56' },
  { icon: '🌿', texto: 'Ganaste 50 puntos eco', tiempo: 'Hace 5h', color: '#3B6D11' },
  { icon: '📅', texto: 'Te registraste al taller de compostaje', tiempo: 'Ayer', color: '#185FA5' },
  { icon: '🔥', texto: 'Racha de 7 días consecutivos', tiempo: 'Ayer', color: '#993C1D' },
]

export default function Home() {
  const hora = new Date().getHours()
  const saludo = hora < 12 ? 'Buenos días' : hora < 18 ? 'Buenas tardes' : 'Buenas noches'

  return (
    <div style={{ minHeight: '100vh', background: '#f4f6f3', fontFamily: "'Segoe UI', sans-serif", paddingBottom: 80 }}>

      {/* Header saludo */}
      <div style={{
        background: 'linear-gradient(160deg, #0F6E56 0%, #1D9E75 100%)',
        padding: '44px 20px 28px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: -20, right: -20,
          width: 130, height: 130, borderRadius: '50%',
          background: 'rgba(255,255,255,0.07)',
        }} />
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13, margin: '0 0 2px' }}>
          {saludo} 👋
        </p>
        <h1 style={{ color: '#fff', fontSize: 22, fontWeight: 700, margin: '0 0 4px' }}>
          Carlos Pérez
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: 13, margin: 0 }}>
          ¡Sigamos cuidando el planeta hoy! 🌍
        </p>
      </div>

      {/* Stats */}
      <div style={{ display: 'flex', gap: 10, padding: '0 16px', marginTop: -20, marginBottom: 20, position: 'relative', zIndex: 2 }}>
        {[
          { icon: '📚', valor: 12, label: 'Lecciones' },
          { icon: '🌿', valor: 340, label: 'Puntos eco' },
          { icon: '🔥', valor: '7d', label: 'Racha' },
        ].map((s, i) => (
          <div key={i} style={{
            flex: 1, background: '#fff', borderRadius: 14,
            padding: '12px 8px', textAlign: 'center',
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
          }}>
            <div style={{ fontSize: 18, marginBottom: 2 }}>{s.icon}</div>
            <div style={{ fontSize: 17, fontWeight: 700, color: '#0F6E56' }}>{s.valor}</div>
            <div style={{ fontSize: 11, color: '#888' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Carrusel noticias */}
      <Novedades />

      {/* Acceso rápido a lecciones */}
      <div style={{ padding: '0 16px', marginBottom: 24 }}>
        <h2 style={{ fontSize: 15, fontWeight: 700, color: '#1a1a1a', margin: '0 0 12px' }}>
          📚 Continuar aprendiendo
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {lecciones.map(l => (
            <div key={l.id} style={{
              background: '#fff', borderRadius: 14,
              padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 14,
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
            }}>
              <div style={{
                width: 44, height: 44, borderRadius: 12,
                background: l.bg, display: 'flex',
                alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0,
              }}>{l.icon}</div>
              <div style={{ flex: 1 }}>
                <p style={{ margin: '0 0 6px', fontWeight: 600, fontSize: 14, color: '#1a1a1a' }}>{l.titulo}</p>
                <div style={{ background: '#f0f0f0', borderRadius: 10, height: 6, overflow: 'hidden' }}>
                  <div style={{
                    width: `${l.progreso}%`, height: '100%',
                    background: l.color, borderRadius: 10,
                    transition: 'width 0.5s ease',
                  }} />
                </div>
                <p style={{ margin: '4px 0 0', fontSize: 11, color: '#888' }}>{l.progreso}% completado</p>
              </div>
              <span style={{
                fontSize: 12, fontWeight: 600,
                color: l.progreso === 100 ? '#0F6E56' : '#888',
              }}>
                {l.progreso === 100 ? '✅' : '›'}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Actividades recientes */}
      <div style={{ padding: '0 16px', marginBottom: 24 }}>
        <h2 style={{ fontSize: 15, fontWeight: 700, color: '#1a1a1a', margin: '0 0 12px' }}>
          🕓 Actividad reciente
        </h2>
        <div style={{ background: '#fff', borderRadius: 14, overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
          {actividades.map((a, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 14,
              padding: '13px 16px',
              borderBottom: i < actividades.length - 1 ? '0.5px solid #f0f0f0' : 'none',
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: a.color + '20',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 18, flexShrink: 0,
              }}>{a.icon}</div>
              <div style={{ flex: 1 }}>
                <p style={{ margin: 0, fontSize: 13, fontWeight: 500, color: '#1a1a1a' }}>{a.texto}</p>
                <p style={{ margin: '2px 0 0', fontSize: 11, color: '#aaa' }}>{a.tiempo}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}
