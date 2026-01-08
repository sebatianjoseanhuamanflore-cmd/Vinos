import { useState, useEffect } from 'react'
import { getContactoData, saveContactoData } from '../services/contentService'
import AdminSidebar from './AdminSidebar'
import './AdminPages.css'

const AdminContacto = () => {
  const [data, setData] = useState({
    direccion: '',
    email: '',
    telefono: '',
    horario: '',
    whatsapp: '',
    mapaUrl: ''
  })
  const [message, setMessage] = useState('')

  useEffect(() => {
    const contactData = getContactoData()
    setData(contactData)
  }, [])

  const handleSave = () => {
    saveContactoData(data)
    setMessage('Datos de contacto guardados exitosamente')
    setTimeout(() => setMessage(''), 3000)
  }

  return (
    <div className="admin-page">
      <AdminSidebar />
      <div className="admin-content">
        <div className="admin-header">
          <h1>Gestión de Contacto</h1>
          <button onClick={handleSave} className="btn-save">Guardar Cambios</button>
        </div>

        {message && <div className="success-message">{message}</div>}

        <div className="admin-form">
          <section className="form-section">
            <h2>Información de Contacto</h2>
            <div className="form-group">
              <label>Dirección</label>
              <input
                type="text"
                value={data.direccion}
                onChange={(e) => setData({ ...data, direccion: e.target.value })}
                placeholder="Lima, Perú"
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={data.email}
                  onChange={(e) => setData({ ...data, email: e.target.value })}
                  placeholder="info@lespritduvin.pe"
                />
              </div>
              <div className="form-group">
                <label>Teléfono</label>
                <input
                  type="text"
                  value={data.telefono}
                  onChange={(e) => setData({ ...data, telefono: e.target.value })}
                  placeholder="+51 XXX XXX XXX"
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>WhatsApp (número sin +)</label>
                <input
                  type="text"
                  value={data.whatsapp}
                  onChange={(e) => setData({ ...data, whatsapp: e.target.value })}
                  placeholder="51999999999"
                />
              </div>
              <div className="form-group">
                <label>Horario de Atención</label>
                <input
                  type="text"
                  value={data.horario}
                  onChange={(e) => setData({ ...data, horario: e.target.value })}
                  placeholder="Lunes a Viernes: 9:00 AM - 6:00 PM"
                />
              </div>
            </div>
          </section>

          <section className="form-section">
            <h2>Mapa</h2>
            <div className="form-group">
              <label>URL del Mapa (Google Maps Embed)</label>
              <input
                type="text"
                value={data.mapaUrl}
                onChange={(e) => setData({ ...data, mapaUrl: e.target.value })}
                placeholder="https://www.google.com/maps/embed?pb=..."
              />
              <p className="form-help">
                Para obtener la URL del mapa, ve a Google Maps, busca tu ubicación, 
                haz clic en "Compartir" → "Insertar un mapa" y copia la URL del iframe.
              </p>
            </div>
            {data.mapaUrl && (
              <div className="mapa-preview">
                <iframe
                  src={data.mapaUrl}
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  title="Vista previa del mapa"
                ></iframe>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}

export default AdminContacto
