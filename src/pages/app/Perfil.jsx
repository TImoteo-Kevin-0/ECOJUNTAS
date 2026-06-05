import { useState } from 'react'

const stats = [
  { label: 'Lecciones', value: 12, icon: '📚' },
  { label: 'Puntos eco', value: 340, icon: '🌿' },
  { label: 'Racha', value: '7d', icon: '🔥' },
]

const logros = [
  { id: 1, icon: '🌱', titulo: 'Primer paso', desc: 'Completaste tu primera lección', ganado: true },
  { id: 2, icon: '♻️', titulo: 'Reciclador', desc: 'Registraste 5 acciones de reciclaje', ganado: true },
  { id: 3, icon: '💧', titulo: 'Guardián del agua', desc: 'Aprende sobre conservación del agua', ganado: false },
  { id: 4, icon: '🌳', titulo: 'Sembrador', desc: 'Completa el módulo de reforestación', ganado: false },
]

const acciones = [
  { icon: '👤', label: 'Editar perfil' },
  { icon: '🔔', label: 'Notificaciones' },
  { icon: '🔒', label: 'Privacidad' },
  { icon: '❓', label: 'Ayuda' },
  { icon: '🚪', label: 'Cerrar sesión', danger: true },
]

export default function Perfil() {
  const [tab, setTab] = useState('logros')
  const [editando, setEditando] = useState(false)
  const [nombre, setNombre] = useState('Carlos Pérez')
  const [nombreTemp, setNombreTemp] = useState(nombre)
  const [fotoIdx, setFotoIdx] = useState(0)

  const avatarColores = [
    { bg: '#0F6E56', text: '#E1F5EE' },
    { bg: '#185FA5', text: '#E6F1FB' },
    { bg: '#854F0B', text: '#FAEEDA' },
    { bg: '#993C1D', text: '#FAECE7' },
    { bg: '#533AB7', text: '#EEEDFE' },
  ]
  const avatar = avatarColores[fotoIdx]
  const iniciales = nombre.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()

  const guardar = () => {
    setNombre(nombreTemp)
    setEditando(false)
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f4f6f3', fontFamily: "'Segoe UI', sans-serif", paddingBottom: 80 }}>

      {/* Header verde */}
      <div style={{
        background: 'linear-gradient(160deg, #0F6E56 0%, #1D9E75 100%)',
        padding: '40px 20px 70px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: -30, right: -30,
          width: 160, height: 160, borderRadius: '50%',
          background: 'rgba(255,255,255,0.07)',
        }} />
        <div style={{
          position: 'absolute', bottom: -50, left: -20,
          width: 120, height: 120, borderRadius: '50%',
          background: 'rgba(255,255,255,0.05)',
        }} />

        <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 13, margin: '0 0 2px', letterSpacing: 1 }}>
          ¡Bienvenido anconero! 🌊
        </p>
        <h1 style={{ color: '#fff', fontSize: 22, fontWeight: 700, margin: 0 }}>{nombre}</h1>
        <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12, margin: '4px 0 0' }}>Miembro desde 2024 · Ancón, Lima</p>
      </div>

      {/* Avatar flotante */}
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: -45, marginBottom: 12, position: 'relative', zIndex: 2 }}>
        <div style={{ position: 'relative' }}>
          <div
            onClick={() => setFotoIdx((fotoIdx + 1) % avatarColores.length)}
            style={{
              width: 86, height: 86, borderRadius: '50%',
              background: avatar.bg,
              border: '4px solid #fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 28, fontWeight: 700, color: avatar.text,
              cursor: 'pointer',
              boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
              transition: 'transform 0.2s',
              userSelect: 'none',
            }}
          >
            {iniciales}
          </div>
          <div style={{
            position: 'absolute', bottom: 2, right: 2,
            width: 22, height: 22, borderRadius: '50%',
            background: '#1D9E75', border: '2px solid #fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 11,
          }}>✏️</div>
        </div>
      </div>

      {/* Nombre editable */}
      <div style={{ textAlign: 'center', marginBottom: 20, padding: '0 20px' }}>
        {editando ? (
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center', alignItems: 'center' }}>
            <input
              value={nombreTemp}
              onChange={e => setNombreTemp(e.target.value)}
              style={{
                fontSize: 16, fontWeight: 600, textAlign: 'center',
                border: '1.5px solid #1D9E75', borderRadius: 10,
                padding: '6px 12px', outline: 'none', background: '#fff',
                color: '#1a1a1a', maxWidth: 180,
              }}
              autoFocus
            />
            <button onClick={guardar} style={{
              background: '#0F6E56', color: '#fff', border: 'none',
              borderRadius: 10, padding: '6px 14px', fontWeight: 600,
              fontSize: 13, cursor: 'pointer',
            }}>Guardar</button>
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            <span style={{ fontSize: 17, fontWeight: 700, color: '#1a1a1a' }}>{nombre}</span>
            <button onClick={() => { setNombreTemp(nombre); setEditando(true) }} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              fontSize: 14, color: '#888',
            }}>✏️</button>
          </div>
        )}
        <p style={{ fontSize: 13, color: '#888', margin: '4px 0 0' }}>legendl210@outlook.com</p>
      </div>

      {/* Stats */}
      <div style={{ display: 'flex', gap: 10, padding: '0 20px', marginBottom: 20 }}>
        {stats.map((s, i) => (
          <div key={i} style={{
            flex: 1, background: '#fff', borderRadius: 14,
            padding: '12px 8px', textAlign: 'center',
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
          }}>
            <div style={{ fontSize: 20, marginBottom: 2 }}>{s.icon}</div>
            <div style={{ fontSize: 17, fontWeight: 700, color: '#0F6E56' }}>{s.value}</div>
            <div style={{ fontSize: 11, color: '#888', marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', margin: '0 20px 16px', background: '#e8ede8', borderRadius: 12, padding: 4 }}>
        {['logros', 'ajustes'].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            flex: 1, border: 'none', borderRadius: 10, padding: '8px 0',
            fontWeight: 600, fontSize: 13, cursor: 'pointer',
            background: tab === t ? '#fff' : 'transparent',
            color: tab === t ? '#0F6E56' : '#888',
            boxShadow: tab === t ? '0 1px 6px rgba(0,0,0,0.08)' : 'none',
            transition: 'all 0.2s',
          }}>
            {t === 'logros' ? '🏅 Logros' : '⚙️ Ajustes'}
          </button>
        ))}
      </div>

      {/* Tab: Logros */}
      {tab === 'logros' && (
        <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {logros.map(l => (
            <div key={l.id} style={{
              background: '#fff', borderRadius: 14,
              padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 14,
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
              opacity: l.ganado ? 1 : 0.5,
            }}>
              <div style={{
                width: 44, height: 44, borderRadius: 12,
                background: l.ganado ? 'linear-gradient(135deg, #E1F5EE, #9FE1CB)' : '#f0f0f0',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 22, flexShrink: 0,
              }}>{l.icon}</div>
              <div style={{ flex: 1 }}>
                <p style={{ margin: 0, fontWeight: 600, fontSize: 14, color: '#1a1a1a' }}>{l.titulo}</p>
                <p style={{ margin: '2px 0 0', fontSize: 12, color: '#888' }}>{l.desc}</p>
              </div>
              {l.ganado && <span style={{ fontSize: 16 }}>✅</span>}
            </div>
          ))}
        </div>
      )}

      {/* Tab: Ajustes */}
      {tab === 'ajustes' && (
        <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          {acciones.map((a, i) => (
            <button key={i} style={{
              background: '#fff', border: 'none', borderRadius: 14,
              padding: '15px 16px', display: 'flex', alignItems: 'center', gap: 14,
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
              cursor: 'pointer', width: '100%', textAlign: 'left',
            }}>
              <span style={{ fontSize: 20 }}>{a.icon}</span>
              <span style={{
                flex: 1, fontSize: 14, fontWeight: 500,
                color: a.danger ? '#993C1D' : '#1a1a1a',
              }}>{a.label}</span>
              {!a.danger && <span style={{ color: '#ccc', fontSize: 16 }}>›</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
