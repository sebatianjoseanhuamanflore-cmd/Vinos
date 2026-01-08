import { useState, useEffect } from 'react'
import { getNovedades, addNovedad, updateNovedad, deleteNovedad } from '../services/contentService'
import AdminSidebar from './AdminSidebar'
import './AdminPages.css'

const AdminNovedades = () => {
  const [novedades, setNovedades] = useState([])
  const [editingIndex, setEditingIndex] = useState(null)
  const [formData, setFormData] = useState({
    titulo: '',
    descripcion: '',
    contenido: '',
    categoria: '',
    imagen: '',
    enlace: ''
  })
  const [message, setMessage] = useState('')

  useEffect(() => {
    const data = getNovedades()
    setNovedades(data)
  }, [])

  const handleSave = () => {
    if (editingIndex !== null) {
      updateNovedad(editingIndex, formData)
      setMessage('Novedad actualizada exitosamente')
    } else {
      addNovedad(formData)
      setMessage('Novedad creada exitosamente')
    }
    setNovedades(getNovedades())
    resetForm()
    setTimeout(() => setMessage(''), 3000)
  }

  const handleEdit = (index) => {
    setEditingIndex(index)
    setFormData(novedades[index])
  }

  const handleDelete = (index) => {
    if (window.confirm('¿Estás seguro de eliminar esta novedad?')) {
      deleteNovedad(index)
      setNovedades(getNovedades())
      setMessage('Novedad eliminada exitosamente')
      setTimeout(() => setMessage(''), 3000)
    }
  }

  const resetForm = () => {
    setFormData({
      titulo: '',
      descripcion: '',
      contenido: '',
      categoria: '',
      imagen: '',
      enlace: ''
    })
    setEditingIndex(null)
  }

  return (
    <div className="admin-page">
      <AdminSidebar />
      <div className="admin-content">
        <div className="admin-header">
          <h1>Gestión de Novedades</h1>
        </div>

        {message && <div className="success-message">{message}</div>}

        <div className="admin-form">
          {/* Formulario */}
          <section className="form-section">
            <h2>{editingIndex !== null ? 'Editar Novedad' : 'Nueva Novedad'}</h2>
            <div className="form-row">
              <div className="form-group">
                <label>Título *</label>
                <input
                  type="text"
                  value={formData.titulo}
                  onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Categoría</label>
                <input
                  type="text"
                  value={formData.categoria}
                  onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}
                  placeholder="Noticias, Eventos, Promociones..."
                />
              </div>
            </div>
            <div className="form-group">
              <label>Descripción</label>
              <textarea
                value={formData.descripcion}
                onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                rows="3"
              />
            </div>
            <div className="form-group">
              <label>Contenido</label>
              <textarea
                value={formData.contenido}
                onChange={(e) => setFormData({ ...formData, contenido: e.target.value })}
                rows="6"
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>URL de Imagen</label>
                <input
                  type="text"
                  value={formData.imagen}
                  onChange={(e) => setFormData({ ...formData, imagen: e.target.value })}
                  placeholder="https://..."
                />
              </div>
              <div className="form-group">
                <label>Enlace (opcional)</label>
                <input
                  type="text"
                  value={formData.enlace}
                  onChange={(e) => setFormData({ ...formData, enlace: e.target.value })}
                  placeholder="https://..."
                />
              </div>
            </div>
            <div className="form-actions">
              <button onClick={handleSave} className="btn-save">
                {editingIndex !== null ? 'Actualizar' : 'Crear'} Novedad
              </button>
              {editingIndex !== null && (
                <button onClick={resetForm} className="btn-cancel">Cancelar</button>
              )}
            </div>
          </section>

          {/* Lista de Novedades */}
          <section className="form-section">
            <h2>Novedades Existentes ({novedades.length})</h2>
            {novedades.length > 0 ? (
              <div className="items-list">
                {novedades.map((novedad, index) => (
                  <div key={index} className="item-card">
                    <div className="item-header">
                      <h3>{novedad.titulo || 'Sin título'}</h3>
                      <div className="item-actions">
                        <button onClick={() => handleEdit(index)} className="btn-edit">Editar</button>
                        <button onClick={() => handleDelete(index)} className="btn-remove">Eliminar</button>
                      </div>
                    </div>
                    {novedad.descripcion && <p className="item-preview">{novedad.descripcion}</p>}
                    {novedad.categoria && (
                      <span className="item-category">{novedad.categoria}</span>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p>No hay novedades creadas aún.</p>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}

export default AdminNovedades
