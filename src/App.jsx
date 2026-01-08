import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Nosotros from './pages/Nosotros'
import Catalogo from './pages/Catalogo'
import Novedades from './pages/Novedades'
import Contacto from './pages/Contacto'
import AdminLogin from './admin/AdminLogin'
import AdminDashboard from './admin/AdminDashboard'
import AdminHome from './admin/AdminHome'
import AdminNosotros from './admin/AdminNosotros'
import AdminCatalogo from './admin/AdminCatalogo'
import AdminNovedades from './admin/AdminNovedades'
import AdminContacto from './admin/AdminContacto'
import { AuthProvider, useAuth } from './admin/AuthContext'
import './styles/App.css'

// Componente para proteger rutas admin
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth()
  return isAuthenticated ? children : <Navigate to="/admin" replace />
}

// Layout para páginas públicas
const PublicLayout = ({ children }) => (
  <>
    <Header />
    <main>{children}</main>
    <Footer />
  </>
)

// Layout para admin
const AdminLayout = ({ children }) => (
  <div className="admin-layout">
    {children}
  </div>
)

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Rutas públicas */}
          <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
          <Route path="/nosotros" element={<PublicLayout><Nosotros /></PublicLayout>} />
          <Route path="/catalogo" element={<PublicLayout><Catalogo /></PublicLayout>} />
          <Route path="/novedades" element={<PublicLayout><Novedades /></PublicLayout>} />
          <Route path="/contacto" element={<PublicLayout><Contacto /></PublicLayout>} />
          
          {/* Rutas admin */}
          <Route path="/admin" element={<AdminLayout><AdminLogin /></AdminLayout>} />
          <Route 
            path="/admin/dashboard" 
            element={
              <ProtectedRoute>
                <AdminLayout><AdminDashboard /></AdminLayout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/home" 
            element={
              <ProtectedRoute>
                <AdminLayout><AdminHome /></AdminLayout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/nosotros" 
            element={
              <ProtectedRoute>
                <AdminLayout><AdminNosotros /></AdminLayout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/catalogo" 
            element={
              <ProtectedRoute>
                <AdminLayout><AdminCatalogo /></AdminLayout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/novedades" 
            element={
              <ProtectedRoute>
                <AdminLayout><AdminNovedades /></AdminLayout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/contacto" 
            element={
              <ProtectedRoute>
                <AdminLayout><AdminContacto /></AdminLayout>
              </ProtectedRoute>
            } 
          />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App
