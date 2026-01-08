import { useState, useEffect } from 'react'
import { getHomeContent, saveHomeContent } from '../services/contentService'
import AdminSidebar from './AdminSidebar'
import './AdminPages.css'

const AdminHome = () => {
  const [content, setContent] = useState({
    slides: [],
    welcomeMessage: '',
    sections: []
  })
  const [message, setMessage] = useState('')

  useEffect(() => {
    const data = getHomeContent()
    setContent(data)
  }, [])

  const handleSave = () => {
    saveHomeContent(content)
    setMessage('Contenido guardado exitosamente')
    setTimeout(() => setMessage(''), 3000)
  }

  const addSlide = () => {
    setContent({
      ...content,
      slides: [...content.slides, {
        title: '',
        subtitle: '',
        image: '',
        buttonText: '',
        buttonLink: ''
      }]
    })
  }

  const updateSlide = (index, field, value) => {
    const updatedSlides = [...content.slides]
    updatedSlides[index][field] = value
    setContent({ ...content, slides: updatedSlides })
  }

  const removeSlide = (index) => {
    const updatedSlides = content.slides.filter((_, i) => i !== index)
    setContent({ ...content, slides: updatedSlides })
  }

  const addSection = () => {
    setContent({
      ...content,
      sections: [...content.sections, {
        title: '',
        description: '',
        image: '',
        buttonText: '',
        link: ''
      }]
    })
  }

  const updateSection = (index, field, value) => {
    const updatedSections = [...content.sections]
    updatedSections[index][field] = value
    setContent({ ...content, sections: updatedSections })
  }

  const removeSection = (index) => {
    const updatedSections = content.sections.filter((_, i) => i !== index)
    setContent({ ...content, sections: updatedSections })
  }

  return (
    <div className="admin-page">
      <AdminSidebar />
      <div className="admin-content">
        <div className="admin-header">
          <h1>Gestión del Home</h1>
          <button onClick={handleSave} className="btn-save">Guardar Cambios</button>
        </div>

        {message && <div className="success-message">{message}</div>}

        <div className="admin-form">
          {/* Mensaje de Bienvenida */}
          <section className="form-section">
            <h2>Mensaje de Bienvenida</h2>
            <textarea
              value={content.welcomeMessage}
              onChange={(e) => setContent({ ...content, welcomeMessage: e.target.value })}
              rows="4"
              placeholder="Escribe el mensaje de bienvenida..."
            />
          </section>

          {/* Slider */}
          <section className="form-section">
            <div className="section-header">
              <h2>Slider Principal</h2>
              <button onClick={addSlide} className="btn-add">+ Agregar Slide</button>
            </div>
            {content.slides.map((slide, index) => (
              <div key={index} className="item-card">
                <div className="item-header">
                  <h3>Slide {index + 1}</h3>
                  <button onClick={() => removeSlide(index)} className="btn-remove">Eliminar</button>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Título</label>
                    <input
                      type="text"
                      value={slide.title}
                      onChange={(e) => updateSlide(index, 'title', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Subtítulo</label>
                    <input
                      type="text"
                      value={slide.subtitle}
                      onChange={(e) => updateSlide(index, 'subtitle', e.target.value)}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>URL de Imagen</label>
                  <input
                    type="text"
                    value={slide.image}
                    onChange={(e) => updateSlide(index, 'image', e.target.value)}
                    placeholder="https://..."
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Texto del Botón</label>
                    <input
                      type="text"
                      value={slide.buttonText}
                      onChange={(e) => updateSlide(index, 'buttonText', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Enlace del Botón</label>
                    <input
                      type="text"
                      value={slide.buttonLink}
                      onChange={(e) => updateSlide(index, 'buttonLink', e.target.value)}
                      placeholder="/catalogo"
                    />
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* Secciones Destacadas */}
          <section className="form-section">
            <div className="section-header">
              <h2>Secciones Destacadas</h2>
              <button onClick={addSection} className="btn-add">+ Agregar Sección</button>
            </div>
            {content.sections.map((section, index) => (
              <div key={index} className="item-card">
                <div className="item-header">
                  <h3>Sección {index + 1}</h3>
                  <button onClick={() => removeSection(index)} className="btn-remove">Eliminar</button>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Título</label>
                    <input
                      type="text"
                      value={section.title}
                      onChange={(e) => updateSection(index, 'title', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>URL de Imagen</label>
                    <input
                      type="text"
                      value={section.image}
                      onChange={(e) => updateSection(index, 'image', e.target.value)}
                      placeholder="https://..."
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Descripción</label>
                  <textarea
                    value={section.description}
                    onChange={(e) => updateSection(index, 'description', e.target.value)}
                    rows="3"
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Texto del Botón</label>
                    <input
                      type="text"
                      value={section.buttonText}
                      onChange={(e) => updateSection(index, 'buttonText', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Enlace</label>
                    <input
                      type="text"
                      value={section.link}
                      onChange={(e) => updateSection(index, 'link', e.target.value)}
                      placeholder="/catalogo"
                    />
                  </div>
                </div>
              </div>
            ))}
          </section>
        </div>
      </div>
    </div>
  )
}

export default AdminHome
