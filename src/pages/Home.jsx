import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getHomeContent } from '../services/contentService'
import './Home.css'

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [homeContent, setHomeContent] = useState({
    slides: [],
    welcomeMessage: '',
    sections: []
  })

  useEffect(() => {
    const content = getHomeContent()
    setHomeContent(content)
    
    if (content.slides.length > 0) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % content.slides.length)
      }, 5000)
      return () => clearInterval(interval)
    }
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % homeContent.slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + homeContent.slides.length) % homeContent.slides.length)
  }

  return (
    <div className="home">
      {/* Slider Principal */}
      <section className="hero-slider">
        {homeContent.slides.length > 0 ? (
          <>
            <div className="slider-container">
              {homeContent.slides.map((slide, index) => (
                <div
                  key={index}
                  className={`slide ${index === currentSlide ? 'active' : ''}`}
                  style={{ backgroundImage: `url(${slide.image})` }}
                >
                  <div className="slide-overlay">
                    <div className="slide-content">
                      <h2>{slide.title}</h2>
                      {slide.subtitle && <p>{slide.subtitle}</p>}
                      {slide.buttonText && (
                        <Link to={slide.buttonLink || '/catalogo'} className="btn">
                          {slide.buttonText}
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {homeContent.slides.length > 1 && (
              <>
                <button className="slider-btn prev" onClick={prevSlide}>‹</button>
                <button className="slider-btn next" onClick={nextSlide}>›</button>
                <div className="slider-dots">
                  {homeContent.slides.map((_, index) => (
                    <button
                      key={index}
                      className={`dot ${index === currentSlide ? 'active' : ''}`}
                      onClick={() => setCurrentSlide(index)}
                    />
                  ))}
                </div>
              </>
            )}
          </>
        ) : (
          <div className="slider-placeholder">
            <h2>Bienvenido a L'Esprit du Vin Perú</h2>
            <p>Vinos de excelencia</p>
          </div>
        )}
      </section>

      {/* Mensaje de Bienvenida */}
      {homeContent.welcomeMessage && (
        <section className="welcome-section section">
          <div className="container">
            <div className="welcome-content">
              <h2 className="section-title">Bienvenidos</h2>
              <p className="welcome-text">{homeContent.welcomeMessage}</p>
            </div>
          </div>
        </section>
      )}

      {/* Secciones Destacadas */}
      {homeContent.sections && homeContent.sections.length > 0 && (
        <section className="featured-sections section">
          <div className="container">
            <div className="sections-grid">
              {homeContent.sections.map((section, index) => (
                <div key={index} className="featured-card">
                  {section.image && (
                    <div className="card-image">
                      <img src={section.image} alt={section.title} />
                    </div>
                  )}
                  <div className="card-content">
                    <h3>{section.title}</h3>
                    {section.description && <p>{section.description}</p>}
                    {section.buttonText && (
                      <Link to={section.link || '#'} className="btn btn-secondary">
                        {section.buttonText}
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Llamado a la Acción */}
      <section className="cta-section section">
        <div className="container">
          <div className="cta-content">
            <h2>Descubre Nuestro Catálogo</h2>
            <p>Explora nuestra selección de vinos de excelencia</p>
            <Link to="/catalogo" className="btn">Ver Catálogo</Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
