import { useState, useEffect } from 'react'
import { getNovedades } from '../services/contentService'
import './Novedades.css'

const Novedades = () => {
  const [novedades, setNovedades] = useState([])

  useEffect(() => {
    const data = getNovedades()
    setNovedades(data)
  }, [])

  const formatDate = (dateString) => {
    if (!dateString) return ''
    const date = new Date(dateString)
    return date.toLocaleDateString('es-PE', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className="novedades">
      {/* Hero Section */}
      <section className="novedades-hero">
        <div className="hero-overlay">
          <div className="container">
            <h1>Novedades</h1>
            <p>Últimas noticias, eventos y promociones</p>
          </div>
        </div>
      </section>

      {/* Lista de Novedades */}
      <section className="section">
        <div className="container">
          {novedades.length > 0 ? (
            <div className="novedades-grid">
              {novedades.map((novedad, index) => (
                <article key={index} className="novedad-card">
                  {novedad.imagen && (
                    <div className="novedad-image">
                      <img src={novedad.imagen} alt={novedad.titulo} />
                    </div>
                  )}
                  <div className="novedad-content">
                    <div className="novedad-meta">
                      {novedad.fecha && (
                        <span className="novedad-fecha">{formatDate(novedad.fecha)}</span>
                      )}
                      {novedad.categoria && (
                        <span className="novedad-categoria">{novedad.categoria}</span>
                      )}
                    </div>
                    <h2 className="novedad-titulo">{novedad.titulo}</h2>
                    {novedad.descripcion && (
                      <p className="novedad-descripcion">{novedad.descripcion}</p>
                    )}
                    {novedad.contenido && (
                      <div className="novedad-contenido">{novedad.contenido}</div>
                    )}
                    {novedad.enlace && (
                      <a href={novedad.enlace} className="novedad-link" target="_blank" rel="noopener noreferrer">
                        Leer más →
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="no-novedades">
              <p>No hay novedades disponibles en este momento.</p>
              <p>Vuelve pronto para estar al día con nuestras últimas noticias y eventos.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Novedades
