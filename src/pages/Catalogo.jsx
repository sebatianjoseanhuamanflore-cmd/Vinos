import { useState, useEffect } from 'react'
import { getCatalogoContent } from '../services/contentService'
import './Catalogo.css'

const Catalogo = () => {
  const [catalogo, setCatalogo] = useState({
    pdfUrl: '',
    descripcion: '',
    vinos: []
  })

  useEffect(() => {
    const data = getCatalogoContent()
    setCatalogo(data)
  }, [])

  const handleDownloadPDF = () => {
    if (catalogo.pdfUrl) {
      window.open(catalogo.pdfUrl, '_blank')
    } else {
      alert('El catálogo PDF no está disponible en este momento.')
    }
  }

  return (
    <div className="catalogo">
      {/* Hero Section */}
      <section className="catalogo-hero">
        <div className="hero-overlay">
          <div className="container">
            <h1>Catálogo de Vinos</h1>
            <p>Descubre nuestra selección exclusiva</p>
          </div>
        </div>
      </section>

      {/* Descripción */}
      <section className="section">
        <div className="container">
          <div className="catalogo-intro">
            {catalogo.descripcion ? (
              <p className="intro-text">{catalogo.descripcion}</p>
            ) : (
              <p className="intro-text">
                Nuestro catálogo incluye una cuidadosa selección de vinos de las mejores bodegas del mundo. 
                Cada botella ha sido elegida por su calidad excepcional y su capacidad para ofrecer una 
                experiencia enológica única.
              </p>
            )}
            <button onClick={handleDownloadPDF} className="btn btn-download">
              📥 Descargar Catálogo PDF
            </button>
          </div>
        </div>
      </section>

      {/* Grid de Vinos */}
      {catalogo.vinos && catalogo.vinos.length > 0 && (
        <section className="section vinos-section">
          <div className="container">
            <h2 className="section-title">Nuestros Vinos</h2>
            <div className="vinos-grid">
              {catalogo.vinos.map((vino, index) => (
                <div key={index} className="vino-card">
                  {vino.imagen && (
                    <div className="vino-image">
                      <img src={vino.imagen} alt={vino.nombre} />
                    </div>
                  )}
                  <div className="vino-content">
                    <h3>{vino.nombre}</h3>
                    {vino.bodega && <p className="vino-bodega">{vino.bodega}</p>}
                    {vino.pais && <p className="vino-pais">📍 {vino.pais}</p>}
                    {vino.descripcion && <p className="vino-descripcion">{vino.descripcion}</p>}
                    {vino.ano && <p className="vino-ano">Año: {vino.ano}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>¿Interesado en algún vino?</h2>
            <p>Contáctanos para más información sobre disponibilidad y precios</p>
            <a href="/contacto" className="btn">Contactar</a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Catalogo
