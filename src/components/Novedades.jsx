import { useState, useEffect, useRef } from 'react'

const noticias = [
    {
        id: 1,
        tag: 'Humedales',
        emoji: '🌿',
        tagColor: '#0F6E56',
        tagBg: '#E1F5EE',
        titulo: 'Los humedales son escudo clave contra el cambio climático',
        descripcion: 'La Fundación Global Nature ganó el LIFE Award 2026 por demostrar científicamente el valor estratégico de los humedales para reducir emisiones.',
        fecha: 'Junio 2026',
        fuente: 'ECOticias / LIFE Award',
        color: '#0F6E56',
        bg: 'linear-gradient(135deg, #E1F5EE 0%, #9FE1CB 100%)',
    },
    {
        id: 2,
        tag: 'Biodiversidad',
        emoji: '🌱',
        tagColor: '#3B6D11',
        tagBg: '#EAF3DE',
        titulo: 'Plantas nativas reducen la huella ecológica en ciudades',
        descripcion: 'La Universidad Complutense de Madrid creó una guía técnica para integrar vegetación autóctona en 12 regiones, reduciendo el impacto ambiental urbano.',
        fecha: 'Marzo 2026',
        fuente: 'Ciencias Ambientales',
        color: '#3B6D11',
        bg: 'linear-gradient(135deg, #EAF3DE 0%, #C0DD97 100%)',
    },
    {
        id: 3,
        tag: 'Tecnología',
        emoji: '⚡',
        tagColor: '#854F0B',
        tagBg: '#FAEEDA',
        titulo: 'Centros de datos de IA: el impacto ambiental que nadie ve',
        descripcion: 'Investigadores advierten que el consumo de agua y energía de los centros de datos crece más rápido que los esfuerzos de sostenibilidad del sector.',
        fecha: '2026',
        fuente: 'CNN en Español',
        color: '#854F0B',
        bg: 'linear-gradient(135deg, #FAEEDA 0%, #FAC775 100%)',
    },
    {
        id: 4,
        tag: 'Ciencia',
        emoji: '🔬',
        tagColor: '#185FA5',
        tagBg: '#E6F1FB',
        titulo: 'Satélites monitorean ecosistemas con precisión sin precedentes',
        descripcion: 'La OMM refuerza el monitoreo colaborativo de la Tierra con herramientas geoespaciales para evaluar el estado de ecosistemas en tiempo real.',
        fecha: 'Enero 2026',
        fuente: 'OMM / Boletín CC',
        color: '#185FA5',
        bg: 'linear-gradient(135deg, #E6F1FB 0%, #B5D4F4 100%)',
    },
    {
        id: 5,
        tag: 'Incendios',
        emoji: '🔥',
        tagColor: '#993C1D',
        tagBg: '#FAECE7',
        titulo: 'El riesgo de incendios forestales se agrava por el clima',
        descripcion: 'Estudios confirman que el aumento de temperaturas y sequías extremas incrementa la frecuencia e intensidad de incendios en todo el mundo.',
        fecha: '2026',
        fuente: 'EcoAvant',
        color: '#993C1D',
        bg: 'linear-gradient(135deg, #FAECE7 0%, #F5C4B3 100%)',
    },
]

export default function NovedadesCarrusel() {
    const [current, setCurrent] = useState(0)
    const [dragging, setDragging] = useState(false)
    const startX = useRef(0)
    const timerRef = useRef(null)

    const goTo = (n) => {
        setCurrent((n + noticias.length) % noticias.length)
    }

    const resetTimer = () => {
        clearInterval(timerRef.current)
        timerRef.current = setInterval(() => setCurrent(c => (c + 1) % noticias.length), 5000)
    }

    useEffect(() => {
        resetTimer()
        return () => clearInterval(timerRef.current)
    }, [])

    const onTouchStart = (e) => {
        startX.current = e.touches[0].clientX
        setDragging(true)
    }

    const onTouchEnd = (e) => {
        if (!dragging) return
        const diff = startX.current - e.changedTouches[0].clientX
        if (Math.abs(diff) > 40) {
            goTo(diff > 0 ? current + 1 : current - 1)
            resetTimer()
        }
        setDragging(false)
    }

    const noticia = noticias[current]

    return (
        <div style={{ padding: '0 16px', marginBottom: '24px' }}>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <h2 style={{ fontSize: '15px', fontWeight: '600', color: '#1a1a1a', margin: 0 }}>
                    🌍 Novedades ambientales
                </h2>
                <span style={{ fontSize: '12px', color: '#888' }}>{current + 1} / {noticias.length}</span>
            </div>

            <div
                onTouchStart={onTouchStart}
                onTouchEnd={onTouchEnd}
                style={{
                    background: noticia.bg,
                    borderRadius: '16px',
                    padding: '20px',
                    minHeight: '170px',
                    transition: 'background 0.4s ease',
                    userSelect: 'none',
                    position: 'relative',
                    overflow: 'hidden',
                }}
            >
                <div style={{
                    position: 'absolute', top: -20, right: -20,
                    fontSize: '80px', opacity: 0.15, lineHeight: 1,
                    pointerEvents: 'none',
                }}>
                    {noticia.emoji}
                </div>

                <span style={{
                    display: 'inline-block',
                    fontSize: '11px',
                    fontWeight: '600',
                    padding: '3px 10px',
                    borderRadius: '20px',
                    background: 'rgba(255,255,255,0.6)',
                    color: noticia.color,
                    marginBottom: '10px',
                    backdropFilter: 'blur(4px)',
                }}>
                    {noticia.emoji} {noticia.tag}
                </span>

                <p style={{
                    fontSize: '14px',
                    fontWeight: '600',
                    color: '#1a1a1a',
                    margin: '0 0 8px',
                    lineHeight: '1.4',
                }}>
                    {noticia.titulo}
                </p>

                <p style={{
                    fontSize: '12px',
                    color: '#444',
                    margin: '0 0 12px',
                    lineHeight: '1.6',
                }}>
                    {noticia.descripcion}
                </p>

                <p style={{ fontSize: '11px', color: '#666', margin: 0 }}>
                    {noticia.fecha} · {noticia.fuente}
                </p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '6px', marginTop: '10px' }}>
                {noticias.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => { goTo(i); resetTimer() }}
                        style={{
                            width: i === current ? '20px' : '7px',
                            height: '7px',
                            borderRadius: '4px',
                            border: 'none',
                            background: i === current ? noticia.color : '#ccc',
                            padding: 0,
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                        }}
                    />
                ))}
            </div>
        </div>
    )
}