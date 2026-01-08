import { useState, useEffect } from 'react'
import { getCatalogoContent, saveCatalogoContent } from '../services/contentService'
import AdminSidebar from './AdminSidebar'
import './AdminPages.css'

const AdminCatalogo = () => {
  const [content, setContent] = useState({
    pdfUrl: '',
    descripcion: '',
    vinos: []
  })
  const [message, setMessage] = useState('')

  useEffect(() => {
    const data = getCatalogoContent()
    setContent(data)
  }, [])

  const handleSave = () => {
    saveCatalogoContent(content)
    setMessage('Contenido guardado exitosamente')
    setTimeout(() => setMessage(''), 3000)
  }

  const handleFileUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      // En producción, esto subiría el archivo a un servidor
      // Por ahora, solo guardamos el nombre del archivo
      const reader = new FileReader()
      reader.onload = (event) => {
        // En producción, aquí se subiría el archivo y se obtendría la URL
        setContent({ ...content, pdfUrl: file.name })
      }
      reader.readAsDataURL(file)
    }
  }

  const addVino = () => {
    setContent({
      ...content,
      vinos: [...content.vinos, {
        nombre: '',
        bodega: '',
        pais: '',
        descripcion: '',
        ano: '',
        imagen: ''
      }]
    })
  }

  const updateVino = (index, field, value) => {
    const updatedVinos = [...content.vinos]
    updatedVinos[index][field] = value
    setContent({ ...content, vinos: updatedVinos })
  }

  const removeVino = (index) => {
    const updatedVinos = content.vinos.filter((_, i) => i !== index)
    setContent({ ...content, vinos: updatedVinos })
  }

  return (
    <div className="admin-page">
      <AdminSidebar />
      <div className="admin-content">
        <div className="admin-header">
          <h1>Gestión del Catálogo</h1>
          <button onClick={handleSave} className="btn-save">Guardar Cambios</button>
        </div>

        {message && <div className="success-message">{message}</div>}

        <div className="admin-form">
          <section className="form-section">
            <h2>Catálogo PDF</h2>
            <div className="form-group">
              <label>Subir Catálogo PDF</label>
              <input
                type="file"
                accept=".pdf"
                onChange={handleFileUpload}
              />
              {content.pdfUrl && (
                <p className="file-info">Archivo actual: {content.pdfUrl}</p>
              )}
            </div>
            <div className="form-group">
              <label>URL del PDF (si ya está alojado)</label>
              <input
                type="text"
                value={content.pdfUrl}
                onChange={(e) => setContent({ ...content, pdfUrl: e.target.value })}
                placeholder="https://..."
              />
            </div>
          </section>

          <section className="form-section">
            <h2>Descripción del Catálogo</h2>
            <textarea
              value={content.descripcion}
              onChange={(e) => setContent({ ...content, descripcion: e.target.value })}
              rows="4"
              placeholder="Escribe la descripción del catálogo..."
            />
          </section>

          <section className="form-section">
            <div className="section-header">
              <h2>Vinos</h2>
              <button onClick={addVino} className="btn-add">+ Agregar Vino</button>
            </div>
            {content.vinos.map((vino, index) => (
              <div key={index} className="item-card">
                <div className="item-header">
                  <h3>Vino {index + 1}</h3>
                  <button onClick={() => removeVino(index)} className="btn-remove">Eliminar</button>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Nombre</label>
                    <input
                      type="text"
                      value={vino.nombre}
                      onChange={(e) => updateVino(index, 'nombre', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Bodega</label>
                    <input
                      type="text"
                      value={vino.bodega}
                      onChange={(e) => updateVino(index, 'bodega', e.target.value)}
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>País</label>
                    <input
                      type="text"
                      value={vino.pais}
                      onChange={(e) => updateVino(index, 'pais', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Año</label>
                    <input
                      type="text"
                      value={vino.ano}
                      onChange={(e) => updateVino(index, 'ano', e.target.value)}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>URL de Imagen</label>
                  <input
                    type="text"
                    value={vino.imagen}
                    onChange={(e) => updateVino(index, 'imagen', e.target.value)}
                    placeholder="https://..."
                  />
                </div>
                <div className="form-group">
                  <label>Descripción</label>
                  <textarea
                    value={vino.descripcion}
                    onChange={(e) => updateVino(index, 'descripcion', e.target.value)}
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

export default AdminCatalogo
