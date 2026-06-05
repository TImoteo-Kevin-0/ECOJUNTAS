import { useState } from 'react'

const dias = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']
const diaActual = new Date().getDay()
const diaIdx = diaActual === 0 ? 6 : diaActual - 1

const clasesPorDia = {
  0: [
    { hora: '09:00', titulo: 'Reciclaje en casa', tipo: 'Lección', color: '#0F6E56', bg: '#E1F5EE', icon: '♻️' },
    { hora: '11:00', titulo: 'Manejo de residuos', tipo: 'Taller', color: '#185FA5', bg: '#E6F1FB', icon: '🗑️' },
  ],
  1: [
    { hora: '10:00', titulo: 'Cuidado del agua', tipo: 'Lección', color: '#185FA5', bg: '#E6F1FB', icon: '💧' },
  ],
  2: [
    { hora: '09:00', titulo: 'Energía solar', tipo: 'Lección', color: '#854F0B', bg: '#FAEEDA', icon: '☀️' },
    { hora: '14:00', titulo: 'Taller de compostaje', tipo: 'Taller', color: '#3B6D11', bg: '#EAF3DE', icon: '🌱' },
  ],
  3: [
    { hora: '08:00', titulo: 'Biodiversidad local', tipo: 'Lección', color: '#3B6D11', bg: '#EAF3DE', icon: '🦋' },
    { hora: '16:00', titulo: 'Limpieza de parques', tipo: 'Actividad', color: '#993C1D', bg: '#FAECE7', icon: '🧹' },
  ],
  4: [
    { hora: '10:00', titulo: 'Reforestación', tipo: 'Lección', color: '#3B6D11', bg: '#EAF3DE', icon: '🌳' },
  ],
  5: [
    { hora: '08:00', titulo: 'Jornada de limpieza', tipo: 'Actividad', color: '#993C1D', bg: '#FAECE7', icon: '🧹' },
    { hora: '10:00', titulo: 'Siembra comunitaria', tipo: 'Actividad', color: '#3B6D11', bg: '#EAF3DE', icon: '🌱' },
  ],
  6: [],
}

const proximosEventos = [
  { fecha: '07 Jun', dia: 'Sábado', titulo: 'Jornada de limpieza de playa', lugar: 'Playa Ancón', icon: '🏖️', color: '#185FA5', bg: '#E6F1FB' },
  { fecha: '12 Jun', dia: 'Jueves', titulo: 'Taller de compostaje urbano', lugar: 'Parque central', icon: '🌱', color: '#0F6E56', bg: '#E1F5EE' },
  { fecha: '21 Jun', dia: 'Sábado', titulo: 'Siembra de árboles nativos', lugar: 'Lomas de Ancón', icon: '🌳', color: '#3B6D11', bg: '#EAF3DE' },
  { fecha: '28 Jun', dia: 'Sábado', titulo: 'Feria ecológica comunitaria', lugar: 'Plaza principal', icon: '♻️', color: '#854F0B', bg: '#FAEEDA' },
]

const atencion = [
  { dia: 'Lunes a viernes', hora: '8:00 am – 5:00 pm' },
  { dia: 'Sábados', hora: '8:00 am – 1:00 pm' },
  { dia: 'Domingos', hora: 'Cerrado' },
]

export default function Horario() {
  const [diaSeleccionado, setDiaSeleccionado] = useState(diaIdx)

  const clases = clasesPorDia[diaSeleccionado] || []

  return (
    <div style={{ minHeight: '100vh', background: '#f4f6f3', fontFamily: "'Segoe UI', sans-serif", paddingBottom: 80 }}>

      {/* Header */}
      <div style={{
        background: 'linear-gradient(160deg, #0F6E56 0%, #1D9E75 100%)',
        padding: '44px 20px 28px',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: -20, right: -20,
          width: 130, height: 130, borderRadius: '50%',
          background: 'rgba(255,255,255,0.07)',
        }} />
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13, margin: '0 0 2px' }}>Organización ECOJUNTAS</p>
        <h1 style={{ color: '#fff', fontSize: 22, fontWeight: 700, margin: 0 }}>📅 Horarios</h1>
      </div>

      {/* Selector de días */}
      <div style={{ padding: '20px 16px 0' }}>
        <h2 style={{ fontSize: 15, fontWeight: 700, color: '#1a1a1a', margin: '0 0 12px' }}>
          Clases del día
        </h2>
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4 }}>
          {dias.map((d, i) => (
            <button
              key={i}
              onClick={() => setDiaSeleccionado(i)}
              style={{
                flexShrink: 0,
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                padding: '8px 12px', borderRadius: 12, border: 'none', cursor: 'pointer',
                background: diaSeleccionado === i ? '#0F6E56' : '#fff',
                color: diaSeleccionado === i ? '#fff' : '#888',
                boxShadow: '0 2px 6px rgba(0,0,0,0.06)',
                transition: 'all 0.2s',
                minWidth: 48,
              }}
            >
              <span style={{ fontSize: 11, fontWeight: 500 }}>{d}</span>
              {i === diaIdx && (
                <div style={{
                  width: 5, height: 5, borderRadius: '50%', marginTop: 3,
                  background: diaSeleccionado === i ? 'rgba(255,255,255,0.6)' : '#0F6E56',
                }} />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Clases del día seleccionado */}
      <div style={{ padding: '14px 16px 20px' }}>
        {clases.length === 0 ? (
          <div style={{
            background: '#fff', borderRadius: 14, padding: '24px 16px',
            textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
          }}>
            <p style={{ fontSize: 32, margin: '0 0 8px' }}>😴</p>
            <p style={{ fontSize: 14, color: '#888', margin: 0 }}>No hay clases este día</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {clases.map((c, i) => (
              <div key={i} style={{
                background: '#fff', borderRadius: 14,
                padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 14,
                boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                borderLeft: `4px solid ${c.color}`,
              }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 12,
                  background: c.bg, display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                  fontSize: 22, flexShrink: 0,
                }}>{c.icon}</div>
                <div style={{ flex: 1 }}>
                  <p style={{ margin: 0, fontWeight: 600, fontSize: 14, color: '#1a1a1a' }}>{c.titulo}</p>
                  <p style={{ margin: '3px 0 0', fontSize: 12, color: '#888' }}>
                    🕐 {c.hora} &nbsp;·&nbsp;
                    <span style={{
                      background: c.bg, color: c.color,
                      padding: '1px 8px', borderRadius: 20, fontWeight: 600, fontSize: 11,
                    }}>{c.tipo}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Próximos eventos */}
      <div style={{ padding: '0 16px', marginBottom: 24 }}>
        <h2 style={{ fontSize: 15, fontWeight: 700, color: '#1a1a1a', margin: '0 0 12px' }}>
          🗓️ Próximas actividades
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {proximosEventos.map((e, i) => (
            <div key={i} style={{
              background: '#fff', borderRadius: 14,
              padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 14,
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
            }}>
              <div style={{
                flexShrink: 0, width: 46, textAlign: 'center',
                background: e.bg, borderRadius: 12, padding: '6px 4px',
              }}>
                <p style={{ margin: 0, fontSize: 11, fontWeight: 700, color: e.color }}>{e.fecha.split(' ')[1]}</p>
                <p style={{ margin: 0, fontSize: 16, fontWeight: 800, color: e.color }}>{e.fecha.split(' ')[0]}</p>
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ margin: 0, fontWeight: 600, fontSize: 14, color: '#1a1a1a' }}>{e.titulo}</p>
                <p style={{ margin: '3px 0 0', fontSize: 12, color: '#888' }}>📍 {e.lugar}</p>
              </div>
              <span style={{ fontSize: 22 }}>{e.icon}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Horario de atención */}
      <div style={{ padding: '0 16px', marginBottom: 24 }}>
        <h2 style={{ fontSize: 15, fontWeight: 700, color: '#1a1a1a', margin: '0 0 12px' }}>
          🏢 Horario de atención
        </h2>
        <div style={{ background: '#fff', borderRadius: 14, overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
          {atencion.map((a, i) => (
            <div key={i} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '14px 16px',
              borderBottom: i < atencion.length - 1 ? '0.5px solid #f0f0f0' : 'none',
            }}>
              <span style={{ fontSize: 14, color: '#555', fontWeight: 500 }}>{a.dia}</span>
              <span style={{
                fontSize: 13, fontWeight: 600,
                color: a.hora === 'Cerrado' ? '#993C1D' : '#0F6E56',
              }}>{a.hora}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}