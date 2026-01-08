import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from './AuthContext'
import AdminSidebar from './AdminSidebar'
import './AdminDashboard.css'

const AdminDashboard = () => {
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/admin')
  }

  return (
    <div className="admin-dashboard">
      <AdminSidebar />
      <div className="admin-content">
        <div className="admin-header">
          <h1>Dashboard</h1>
          <button onClick={handleLogout} className="btn-logout">
            Cerrar Sesión
          </button>
        </div>

        <div className="dashboard-content">
          <div className="dashboard-grid">
            <Link to="/admin/home" className="dashboard-card">
              <div className="card-icon">🏠</div>
              <h3>Gestión del Home</h3>
              <p>Administra el slider, mensajes y secciones destacadas</p>
            </Link>

            <Link to="/admin/nosotros" className="dashboard-card">
              <div className="card-icon">👥</div>
              <h3>Gestión de Nosotros</h3>
              <p>Edita la historia, filosofía y valores de la empresa</p>
            </Link>

            <Link to="/admin/catalogo" className="dashboard-card">
              <div className="card-icon">📚</div>
              <h3>Gestión del Catálogo</h3>
              <p>Sube y gestiona el catálogo PDF y vinos</p>
            </Link>

            <Link to="/admin/novedades" className="dashboard-card">
              <div className="card-icon">📰</div>
              <h3>Gestión de Novedades</h3>
              <p>Crea, edita y elimina noticias y eventos</p>
            </Link>

            <Link to="/admin/contacto" className="dashboard-card">
              <div className="card-icon">📞</div>
              <h3>Gestión de Contacto</h3>
              <p>Actualiza información de contacto y ubicación</p>
            </Link>
          </div>

          <div className="dashboard-info">
            <div className="info-box">
              <h3>Bienvenido al Panel Administrativo</h3>
              <p>
                Desde aquí puedes gestionar todo el contenido de la página web pública. 
                Los cambios que realices se reflejarán inmediatamente en el sitio.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
