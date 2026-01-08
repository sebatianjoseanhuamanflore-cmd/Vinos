import { Link, useLocation } from 'react-router-dom'
import './AdminSidebar.css'

const AdminSidebar = () => {
  const location = useLocation()

  const menuItems = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/admin/home', label: 'Home', icon: '🏠' },
    { path: '/admin/nosotros', label: 'Nosotros', icon: '👥' },
    { path: '/admin/catalogo', label: 'Catálogo', icon: '📚' },
    { path: '/admin/novedades', label: 'Novedades', icon: '📰' },
    { path: '/admin/contacto', label: 'Contacto', icon: '📞' }
  ]

  return (
    <aside className="admin-sidebar">
      <div className="sidebar-header">
        <Link to="/admin/dashboard" className="sidebar-logo">
          <h2>L'Esprit du Vin</h2>
          <span>Admin</span>
        </Link>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="sidebar-footer">
        <Link to="/" target="_blank" className="view-site">
          👁️ Ver Sitio Web
        </Link>
      </div>
    </aside>
  )
}

export default AdminSidebar
