import { useState } from 'react'
import { getContactoData } from '../services/contentService'
import './Contacto.css'

const Contacto = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    mensaje: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState('')

  const contactoData = getContactoData()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitMessage('')

    // Simulación de envío (aquí se integraría con el backend)
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitMessage('¡Mensaje enviado con éxito! Nos pondremos en contacto contigo pronto.')
      setFormData({
        nombre: '',
        email: '',
        telefono: '',
        mensaje: ''
      })
    }, 1500)
  }

  const whatsappNumber = contactoData.whatsapp || '51999999999'
  const whatsappMessage = encodeURIComponent('Hola, me interesa conocer más sobre sus vinos.')
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`

  return (
    <div className="contacto">
      {/* Hero Section */}
      <section className="contacto-hero">
        <div className="hero-overlay">
          <div className="container">
            <h1>Contacto</h1>
            <p>Estamos aquí para ayudarte</p>
          </div>
        </div>
      </section>

      {/* Contenido Principal */}
      <section className="section">
        <div className="container">
          <div className="contacto-grid">
            {/* Formulario */}
            <div className="contacto-form-section">
              <h2 className="section-title">Envíanos un Mensaje</h2>
              <form onSubmit={handleSubmit} className="contacto-form">
                <div className="form-group">
                  <label htmlFor="nombre">Nombre Completo *</label>
                  <input
                    type="text"
                    id="nombre"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    required
                    placeholder="Tu nombre"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="tu@email.com"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="telefono">Teléfono</label>
                  <input
                    type="tel"
                    id="telefono"
                    name="telefono"
                    value={formData.telefono}
                    onChange={handleChange}
                    placeholder="+51 XXX XXX XXX"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="mensaje">Mensaje *</label>
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    value={formData.mensaje}
                    onChange={handleChange}
                    required
                    rows="6"
                    placeholder="Escribe tu mensaje aquí..."
                  ></textarea>
                </div>

                {submitMessage && (
                  <div className={`submit-message ${submitMessage.includes('éxito') ? 'success' : 'error'}`}>
                    {submitMessage}
                  </div>
                )}

                <button type="submit" className="btn" disabled={isSubmitting}>
                  {isSubmitting ? 'Enviando...' : 'Enviar Mensaje'}
                </button>
              </form>
            </div>

            {/* Información de Contacto */}
            <div className="contacto-info-section">
              <h2 className="section-title">Información de Contacto</h2>
              
              <div className="info-card">
                <div className="info-item">
                  <div className="info-icon">📍</div>
                  <div>
                    <h3>Dirección</h3>
                    <p>{contactoData.direccion || 'Lima, Perú'}</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">📧</div>
                  <div>
                    <h3>Email</h3>
                    <p>{contactoData.email || 'info@lespritduvin.pe'}</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">📞</div>
                  <div>
                    <h3>Teléfono</h3>
                    <p>{contactoData.telefono || '+51 XXX XXX XXX'}</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">🕒</div>
                  <div>
                    <h3>Horario de Atención</h3>
                    <p>{contactoData.horario || 'Lunes a Viernes: 9:00 AM - 6:00 PM'}</p>
                  </div>
                </div>
              </div>

              {/* Mapa */}
              {contactoData.mapaUrl && (
                <div className="mapa-container">
                  <h3>Ubicación</h3>
                  <div className="mapa">
                    <iframe
                      src={contactoData.mapaUrl}
                      width="100%"
                      height="300"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Ubicación L'Esprit du Vin Perú"
                    ></iframe>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Botón Flotante WhatsApp */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Contactar por WhatsApp"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      </a>
    </div>
  )
}

export default Contacto
