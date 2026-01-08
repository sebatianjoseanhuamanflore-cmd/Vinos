import { useState, useEffect } from 'react'
import { getNosotrosContent } from '../services/contentService'
import './Nosotros.css'

const Nosotros = () => {
  const [content, setContent] = useState({
    historia: '',
    filosofia: '',
    valores: [],
    imagen: ''
  })

  useEffect(() => {
    const data = getNosotrosContent()
    setContent(data)
  }, [])

  return (
    <div className="nosotros">
      {/* Hero Section */}
      <section className="nosotros-hero">
        <div className="hero-overlay">
          <div className="container">
            <h1>Nosotros</h1>
            <p>Conoce nuestra historia y filosofía</p>
          </div>
        </div>
      </section>

      {/* Historia */}
      <section className="section">
        <div className="container">
          <div className="content-grid">
            <div className="content-text">
              <h2 className="section-title">Nuestra Historia</h2>
              {content.imagen && (
                <div className="content-image">
                  <img src={content.imagen} alt="Historia de L'Esprit du Vin" />
                </div>
              )}
              <div className="text-content">
                {content.historia ? (
                  <p>{content.historia}</p>
                ) : (
                  <p>
                    L'Esprit du Vin Perú nació con la pasión por compartir los mejores vinos del mundo. 
                    Desde nuestros inicios, nos hemos dedicado a seleccionar cuidadosamente cada botella, 
                    buscando siempre la excelencia y la calidad que nuestros clientes merecen.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filosofía */}
      <section className="section filosofia-section">
        <div className="container">
          <h2 className="section-title">Nuestra Filosofía</h2>
          <div className="filosofia-content">
            {content.filosofia ? (
              <p className="filosofia-text">{content.filosofia}</p>
            ) : (
              <p className="filosofia-text">
                Creemos que cada vino cuenta una historia única. Nuestra filosofía se basa en la 
                búsqueda constante de vinos excepcionales que reflejen la tradición, el terroir y 
                la pasión de sus creadores. Trabajamos directamente con bodegas reconocidas para 
                ofrecer una experiencia enológica de primer nivel.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="section valores-section">
        <div className="container">
          <h2 className="section-title">Nuestros Valores</h2>
          <div className="valores-grid">
            {content.valores && content.valores.length > 0 ? (
              content.valores.map((valor, index) => (
                <div key={index} className="valor-card">
                  <div className="valor-icon">{valor.icono || '★'}</div>
                  <h3>{valor.titulo}</h3>
                  <p>{valor.descripcion}</p>
                </div>
              ))
            ) : (
              <>
                <div className="valor-card">
                  <div className="valor-icon">★</div>
                  <h3>Excelencia</h3>
                  <p>Buscamos siempre la más alta calidad en cada selección</p>
                </div>
                <div className="valor-card">
                  <div className="valor-icon">✓</div>
                  <h3>Confianza</h3>
                  <p>Construimos relaciones duraderas basadas en la transparencia</p>
                </div>
                <div className="valor-card">
                  <div className="valor-icon">❤</div>
                  <h3>Pasión</h3>
                  <p>Amamos lo que hacemos y se refleja en nuestro trabajo</p>
                </div>
                <div className="valor-card">
                  <div className="valor-icon">🌍</div>
                  <h3>Compromiso</h3>
                  <p>Nos comprometemos con nuestros clientes y proveedores</p>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Nosotros
