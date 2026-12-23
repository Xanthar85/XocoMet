// src/screens/Playas.tsx
import { useState, useEffect } from 'react'

type Franja = {
  nombre: string
  inicio: number
  fin: number
}

const FRANJAS: Franja[] = [
  { nombre: 'Mañana', inicio: 6, fin: 14 },
  { nombre: 'Tarde', inicio: 14, fin: 22 },
  { nombre: 'Noche', inicio: 22, fin: 6 },
]

type Playa = {
  id: string
  nombre: string
  descripcion: string
  lat: number
  lon: number
}

const PLAYAS: Playa[] = [
  { id: 'forti', nombre: 'Playa del Fortí', descripcion: 'La playa de mayor atracción turística de Vinaròs. Ubicada junto al casco histórico, cuenta con Bandera Azul, arena fina y total accesibilidad.', lat: 40.4697, lon: 0.4786 },
  { id: 'fora-del-forat', nombre: 'Playa Fora del Forat', descripcion: 'Playa de arena gruesa y dorada rodeada de palmeras, situada junto al extremo norte del Fortí. Dispone de servicios estivales y chiringuito.', lat: 40.4722, lon: 0.4792 },
  { id: 'clot', nombre: 'Playa del Clot', descripcion: 'Playa de arena fina situada en zona urbana consolidada, con alta afluencia y ambiente familiar.', lat: 40.4625, lon: 0.4722 },
  { id: 'puntal', nombre: 'Playa del Puntal (I y II)', descripcion: 'Emblemática cala de la zona turística sur de Vinaròs. Compuesta por grava y cantos rodados, con vegetación típica mediterránea y gran valor paisajístico.', lat: 40.4487, lon: 0.4575 },
  { id: 'aiguadoliva', nombre: 'Playa d\'Aiguadoliva', descripcion: 'Extremo sur del término municipal, limitando con Benicarló. Compuesta por arena, grava y cantos rodados. Playa apta para perros oficial de Vinaròs.', lat: 40.4430, lon: 0.4537 },
  { id: 'boca-del-riu', nombre: 'Playa de la Boca del Riu', descripcion: 'Espacio costero situado junto a la desembocadura del río Servol en el núcleo urbano.', lat: 40.4667, lon: 0.4764 },
  { id: 'pinar', nombre: 'Playa del Pinar', descripcion: 'Pequeña playa urbana de transición hacia el sur.', lat: 40.4583, lon: 0.4681 },
  { id: 'triador', nombre: 'Playa del Triador', descripcion: 'Playa mixta de arena y grava situada al sur del núcleo urbano, muy frecuentada por vecinos y bañistas.', lat: 40.4542, lon: 0.4639 },
  { id: 'les-salines', nombre: 'Playa de les Salines', descripcion: 'Zona de baño abierta en la franja sur, de cantos rodados y aguas limpias.', lat: 40.4444, lon: 0.4542 },
  { id: 'saldonar', nombre: 'Playa del Saldonar', descripcion: 'Playa abierta compuesta de cantos rodados y grava, dotada de fácil acceso desde las urbanizaciones de la costa norte.', lat: 40.4958, lon: 0.4972 },
  { id: 'llanetes', nombre: 'Cala de les Llanetes', descripcion: 'Extensa cala situada en la zona turística norte. Conformada por grava y cantos rodados. Destaca por la belleza de sus acantilados y práctica de submarinismo.', lat: 40.5042, lon: 0.5033 },
  { id: 'deveses', nombre: 'Playa de les Deveses', descripcion: 'Extensa cala de cantos rodados y grava enmarcada por un entorno natural rústico y acantilados bajos.', lat: 40.5127, lon: 0.5088 },
  { id: 'foradada', nombre: 'Cala de la Foradada', descripcion: 'Singular cala de la zona sur caracterizada por formaciones geológicas erosionadas por el mar.', lat: 40.4500, lon: 0.4597 },
  { id: 'pintes-fondo', nombre: 'Cala del Pintes / Fondo de Bola', descripcion: 'Conjunto de calas de cantos rodados y aguas transparentes muy valoradas para el buceo de superficie y la tranquilidad.', lat: 40.4494, lon: 0.4583 },
  { id: 'pinets', nombre: 'Cala dels Pinets', descripcion: 'Acogedora cala de la zona sur rodeada de vegetación litoral autóctona.', lat: 40.4614, lon: 0.4687 },
  { id: 'roques', nombre: 'Cala de les Roques', descripcion: 'Litoral rocoso orientado al descanso y la pesca deportiva de orilla.', lat: 40.4472, lon: 0.4561 },
  { id: 'cossis', nombre: 'Cala dels Cossis', descripcion: 'Pequeña cala situada en la zona turística norte, muy próxima al casco urbano, ideal para el descanso y un baño tranquilo protegido del viento.', lat: 40.4897, lon: 0.4942 },
  { id: 'barbiguera', nombre: 'Playa de la Barbiguera', descripcion: 'Extensa cala que coincide parcialmente con la desembocadura del barranco homónimo. Compuesta por arena y cantos rodados, alto valor paisajístico.', lat: 40.4979, lon: 0.4986 },
  { id: 'pastor', nombre: 'Cala del Pastor', descripcion: 'Cala de reducidas dimensiones ubicada en la zona turística norte, de carácter íntimo y aguas cristalinas.', lat: 40.5019, lon: 0.5022 },
  { id: 'roca-plana', nombre: 'Cala de la Roca Plana', descripcion: 'Caracterizada por formaciones rocosas planas que facilitan el acceso al agua y el descanso al sol.', lat: 40.5028, lon: 0.5028 },
  { id: 'timbes', nombre: 'Cala de les Timbes', descripcion: 'Pequeña cala de costa acantilada, ideal para el baño tranquilo y la desconexión en la zona norte.', lat: 40.5069, lon: 0.5056 },
  { id: 'sol-de-riu', nombre: 'Playa de Sòl de Riu', descripcion: 'Situada en el paraje natural de Sòl de Riu, donde el río de la Sénia desemboca formando un delta menor y un humedal de gran valor ecológico.', lat: 40.5139, lon: 0.5097 },
  { id: 'riu-senia', nombre: 'Playa Nudista del Riu de la Sénia', descripcion: 'La primera playa por el norte, ubicada junto a la desembocadura del río de la Sénia (frontera autonómica). Entorno totalmente natural y apartado.', lat: 40.5200, lon: 0.5153 },
]

type DatosMarinos = {
  hourly: {
    time: string[]
    wave_height: number[]
    wave_period: number[]
    sea_surface_temperature: number[]
  }
}

type DatosForecast = {
  hourly: {
    time: string[]
    uv_index: number[]
    temperature_2m: number[]
    wind_speed_10m: number[]
  }
}

type FranjaDatos = {
  nombre: string
  dia: string
  oleaje: number
  periodo: number
  tempAgua: number
  uv: number
  tempAire: number
  viento: number
}

const getFranjaDeHora = (hora: number): string => {
  if (hora >= 6 && hora < 14) return 'Mañana'
  if (hora >= 14 && hora < 22) return 'Tarde'
  return 'Noche'
}

function BeachDetail({ playa, onBack }: { playa: Playa; onBack: () => void }) {
  const [marinos, setMarinos] = useState<DatosMarinos | null>(null)
  const [forecast, setForecast] = useState<DatosForecast | null>(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setCargando(true)
    setError(null)

    const urlMarine = `https://marine-api.open-meteo.com/v1/marine?latitude=${playa.lat}&longitude=${playa.lon}&hourly=wave_height,wave_period,sea_surface_temperature&timezone=Europe%2FMadrid&forecast_days=3`
    const urlForecast = `https://api.open-meteo.com/v1/forecast?latitude=${playa.lat}&longitude=${playa.lon}&hourly=uv_index,temperature_2m,wind_speed_10m&timezone=Europe%2FMadrid&forecast_days=3`

    Promise.all([
      fetch(urlMarine).then((res) => {
        if (!res.ok) throw new Error('Error al cargar datos marinos')
        return res.json()
      }),
      fetch(urlForecast).then((res) => {
        if (!res.ok) throw new Error('Error al cargar previsión meteorológica')
        return res.json()
      }),
    ])
      .then(([dataMarine, dataForecast]: [DatosMarinos, DatosForecast]) => {
        setMarinos(dataMarine)
        setForecast(dataForecast)
        setCargando(false)
      })
      .catch((err) => {
        setError(err.message)
        setCargando(false)
      })
  }, [playa])

  const getFranjas = (): FranjaDatos[] => {
    if (!marinos || !forecast) return []

    const resultado: FranjaDatos[] = []
    const ahora = new Date()
    ahora.setMinutes(0, 0, 0)

    const franjasHoy = FRANJAS.map((f) => {
      const fecha = new Date(ahora)
      fecha.setHours(f.inicio, 0, 0, 0)
      if (f.inicio < 6) fecha.setDate(fecha.getDate() + 1)
      return { ...f, fecha }
    }).filter((f) => f.fecha >= ahora)

    const siguientes = FRANJAS.map((f) => {
      const fecha = new Date(ahora)
      fecha.setDate(fecha.getDate() + 1)
      fecha.setHours(f.inicio, 0, 0, 0)
      if (f.inicio < 6) fecha.setDate(fecha.getDate() + 1)
      return { ...f, fecha }
    })

    const todas = [...franjasHoy, ...siguientes].slice(0, 3)

    todas.forEach((f) => {
      const horas = marinos.hourly.time
        .map((t, i) => ({ t, i }))
        .filter(({ t }) => {
          const fecha = new Date(t)
          return fecha >= f.fecha && fecha < new Date(f.fecha.getTime() + 8 * 60 * 60 * 1000)
        })

      if (horas.length === 0) return

      const oleajeMedia = horas.reduce((acc, { i }) => acc + (marinos.hourly.wave_height[i] ?? 0), 0) / horas.length
      const periodoMedia = horas.reduce((acc, { i }) => acc + (marinos.hourly.wave_period[i] ?? 0), 0) / horas.length
      const tempAguaMedia = horas.reduce((acc, { i }) => acc + (marinos.hourly.sea_surface_temperature[i] ?? 0), 0) / horas.length

      const forecastHoras = forecast.hourly.time
        .map((t, i) => ({
          t,
          i,
          uv: forecast.hourly.uv_index[i],
          temp: forecast.hourly.temperature_2m[i],
          viento: forecast.hourly.wind_speed_10m[i],
        }))
        .filter(({ t }) => {
          const fecha = new Date(t)
          return fecha >= f.fecha && fecha < new Date(f.fecha.getTime() + 8 * 60 * 60 * 1000)
        })

      const uvMax = forecastHoras.length > 0 ? Math.max(...forecastHoras.map((h) => h.uv ?? 0)) : 0
      const tempAireMedia = forecastHoras.length > 0 ? forecastHoras.reduce((acc, h) => acc + (h.temp ?? 0), 0) / forecastHoras.length : 0
      const vientoMedio = forecastHoras.length > 0 ? forecastHoras.reduce((acc, h) => acc + (h.viento ?? 0), 0) / forecastHoras.length : 0

      resultado.push({
        nombre: getFranjaDeHora(f.inicio),
        dia: f.fecha.toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric' }),
        oleaje: oleajeMedia,
        periodo: periodoMedia,
        tempAgua: tempAguaMedia,
        uv: uvMax,
        tempAire: tempAireMedia,
        viento: vientoMedio,
      })
    })

    return resultado
  }

  const franjas = getFranjas()

  const getNivelUV = (uv: number): string => {
    if (uv < 3) return 'Bajo'
    if (uv < 6) return 'Moderado'
    if (uv < 8) return 'Alto'
    if (uv < 11) return 'Muy alto'
    return 'Extremo'
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
      <button
        onClick={onBack}
        style={{
          background: 'rgba(255, 255, 255, 0.15)',
          color: 'var(--text-color)',
          border: '1px solid var(--accent-color)',
          borderRadius: '8px',
          padding: '8px 14px',
          fontSize: '0.9rem',
          fontWeight: 'bold',
          cursor: 'pointer',
          alignSelf: 'flex-start',
        }}
      >
        ← Volver al listado de playas
      </button>

      <div style={{ background: 'rgba(26, 26, 26, 0.85)', borderRadius: '14px', padding: '16px', border: '1px solid rgba(255,255,255,0.1)' }}>
        <h2 style={{ fontSize: '1.3rem', color: 'var(--accent-color)', marginBottom: '6px' }}>{playa.nombre}</h2>
        <p style={{ fontSize: '0.9rem', opacity: 0.9, marginBottom: '12px', lineHeight: '1.4' }}>{playa.descripcion}</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.8rem', opacity: 0.7 }}>Lat/Lon: {playa.lat.toFixed(3)}, {playa.lon.toFixed(3)}</span>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${playa.lat},${playa.lon}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--accent-color)', textDecoration: 'none', fontWeight: 'bold', fontSize: '0.85rem' }}
          >
            Cómo llegar ↗
          </a>
        </div>
      </div>

      <h3 style={{ fontSize: '1.1rem', marginTop: '5px', textAlign: 'center', color: 'var(--accent-color)' }}>
        Previsión Meteorológica y Marina
      </h3>

      {cargando && <p style={{ textAlign: 'center', padding: '20px' }}>Cargando previsión marina y meteorológica...</p>}
      {error && <p style={{ textAlign: 'center', color: '#f39c12', padding: '20px' }}>{error}</p>}

      {!cargando && !error && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {franjas.map((f, i) => (
            <div key={i} style={{ background: 'rgba(255,255,255,0.1)', padding: '16px', borderRadius: '12px', backdropFilter: 'blur(10px)' }}>
              <h4 style={{ fontSize: '1.1rem', marginBottom: '12px', borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: '6px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span>{f.nombre}</span>
                <span style={{ fontSize: '0.9rem', color: 'var(--accent-color)', fontWeight: 'bold' }}>{f.dia}</span>
              </h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div style={{ background: 'rgba(0,0,0,0.25)', borderRadius: '10px', padding: '10px', textAlign: 'center' }}>
                  <p style={{ fontSize: '0.8rem', opacity: 0.8, marginBottom: '2px' }}>🌊 Oleaje</p>
                  <p style={{ fontSize: '1.4rem', fontWeight: 'bold', lineHeight: 1.1 }}>{f.oleaje.toFixed(1)} m</p>
                  <p style={{ fontSize: '0.75rem', opacity: 0.6, marginTop: '2px' }}>Periodo: {f.periodo.toFixed(1)}s</p>
                </div>
                <div style={{ background: 'rgba(0,0,0,0.25)', borderRadius: '10px', padding: '10px', textAlign: 'center' }}>
                  <p style={{ fontSize: '0.8rem', opacity: 0.8, marginBottom: '2px' }}>💧 Temp. Agua</p>
                  <p style={{ fontSize: '1.4rem', fontWeight: 'bold', lineHeight: 1.1 }}>{f.tempAgua.toFixed(1)}°C</p>
                </div>
                <div style={{ background: 'rgba(0,0,0,0.25)', borderRadius: '10px', padding: '10px', textAlign: 'center' }}>
                  <p style={{ fontSize: '0.8rem', opacity: 0.8, marginBottom: '2px' }}>🌡️ Temp. Aire</p>
                  <p style={{ fontSize: '1.4rem', fontWeight: 'bold', lineHeight: 1.1 }}>{f.tempAire.toFixed(1)}°C</p>
                </div>
                <div style={{ background: 'rgba(0,0,0,0.25)', borderRadius: '10px', padding: '10px', textAlign: 'center' }}>
                  <p style={{ fontSize: '0.8rem', opacity: 0.8, marginBottom: '2px' }}>💨 Viento</p>
                  <p style={{ fontSize: '1.4rem', fontWeight: 'bold', lineHeight: 1.1 }}>{f.viento.toFixed(1)} km/h</p>
                </div>
              </div>
              <div style={{ marginTop: '10px', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', padding: '8px', textAlign: 'center', fontSize: '0.85rem' }}>
                <span>☀️ Índice UV máx: <strong>{f.uv.toFixed(1)}</strong> ({getNivelUV(f.uv)})</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Playas() {
  const [selectedPlaya, setSelectedPlaya] = useState<Playa | null>(null)

  if (selectedPlaya) {
    return <BeachDetail playa={selectedPlaya} onBack={() => setSelectedPlaya(null)} />
  }

  return (
    <div style={{ padding: '15px' }}>
      <h2 style={{ fontSize: '1.4rem', marginBottom: '15px', textAlign: 'center', textShadow: '1px 1px 3px rgba(0,0,0,0.8)' }}>
        Playas y Calas de Vinaròs
      </h2>

      <p style={{ textAlign: 'center', fontSize: '0.85rem', opacity: 0.8, marginBottom: '20px' }}>
        Selecciona una playa para ver su previsión meteorológica y marina detallada.
      </p>

      <div style={{ display: 'grid', gap: '15px' }}>
        {PLAYAS.map(p => (
          <div
            key={p.id}
            onClick={() => setSelectedPlaya(p)}
            style={{
              background: 'rgba(26, 26, 26, 0.75)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '14px',
              padding: '15px',
              backdropFilter: 'blur(6px)',
              cursor: 'pointer',
              transition: 'transform 0.2s, border-color 0.2s'
            }}
          >
            <h3 style={{ fontSize: '1.1rem', marginBottom: '6px', color: 'var(--accent-color)' }}>
              {p.nombre}
            </h3>
            <p style={{ fontSize: '0.85rem', opacity: 0.9, marginBottom: '10px', lineHeight: '1.4' }}>
              {p.descripcion}
            </p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', opacity: 0.7 }}>
              <span>Lat/Lon: {p.lat.toFixed(3)}, {p.lon.toFixed(3)}</span>
              <span style={{ color: 'var(--accent-color)', fontWeight: 'bold' }}>
                Ver previsión y acceso ↗
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
