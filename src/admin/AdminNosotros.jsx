import { useState, useEffect } from 'react'
import { getNosotrosContent, saveNosotrosContent } from '../services/contentService'
import AdminSidebar from './AdminSidebar'
import './AdminPages.css'

const AdminNosotros = () => {
  const [content, setContent] = useState({
    historia: '',
    filosofia: '',
    valores: [],
    imagen: ''
  })
  const [message, setMessage] = useState('')

  useEffect(() => {
    const data = getNosotrosContent()
    setContent(data)
  }, [])

  const handleSave = () => {
    saveNosotrosContent(content)
    setMessage('Contenido guardado exitosamente')
    setTimeout(() => setMessage(''), 3000)
  }

  const addValor = () => {
    setContent({
      ...content,
      valores: [...content.valores, {
        titulo: '',
        descripcion: '',
        icono: '★'
      }]
    })
  }

  const updateValor = (index, field, value) => {
    const updatedValores = [...content.valores]
    updatedValores[index][field] = value
    setContent({ ...content, valores: updatedValores })
  }

  const removeValor = (index) => {
    const updatedValores = content.valores.filter((_, i) => i !== index)
    setContent({ ...content, valores: updatedValores })
  }

  return (
    <div className="admin-page">
      <AdminSidebar />
      <div className="admin-content">
        <div className="admin-header">
          <h1>Gestión de Nosotros</h1>
          <button onClick={handleSave} className="btn-save">Guardar Cambios</button>
        </div>

        {message && <div className="success-message">{message}</div>}

        <div className="admin-form">
          <section className="form-section">
            <h2>Historia</h2>
            <textarea
              value={content.historia}
              onChange={(e) => setContent({ ...content, historia: e.target.value })}
              rows="6"
              placeholder="Escribe la historia de la empresa..."
            />
          </section>

          <section className="form-section">
            <h2>Filosofía</h2>
            <textarea
              value={content.filosofia}
              onChange={(e) => setContent({ ...content, filosofia: e.target.value })}
              rows="6"
              placeholder="Escribe la filosofía de la empresa..."
            />
          </section>

          <section className="form-section">
            <h2>URL de Imagen</h2>
            <input
              type="text"
              value={content.imagen}
              onChange={(e) => setContent({ ...content, imagen: e.target.value })}
              placeholder="https://..."
            />
          </section>

          <section className="form-section">
            <div className="section-header">
              <h2>Valores</h2>
              <button onClick={addValor} className="btn-add">+ Agregar Valor</button>
            </div>
            {content.valores.map((valor, index) => (
              <div key={index} className="item-card">
                <div className="item-header">
                  <h3>Valor {index + 1}</h3>
                  <button onClick={() => removeValor(index)} className="btn-remove">Eliminar</button>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Título</label>
                    <input
                      type="text"
                      value={valor.titulo}
                      onChange={(e) => updateValor(index, 'titulo', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Icono (emoji o símbolo)</label>
                    <input
                      type="text"
                      value={valor.icono}
                      onChange={(e) => updateValor(index, 'icono', e.target.value)}
                      placeholder="★"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Descripción</label>
                  <textarea
                    value={valor.descripcion}
                    onChange={(e) => updateValor(index, 'descripcion', e.target.value)}
                    rows="3"
                  />
                </div>
              </div>
            ))}
          </section>
        </div>
      </div>
    </div>
  )
}

export default AdminNosotros
