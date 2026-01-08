import { Link } from 'react-router-dom'
import './Footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>L'Esprit du Vin Perú</h3>
            <p>Comercialización y difusión de vinos de excelencia</p>
          </div>
          
          <div className="footer-section">
            <h4>Navegación</h4>
            <ul>
              <li><Link to="/">Inicio</Link></li>
              <li><Link to="/nosotros">Nosotros</Link></li>
              <li><Link to="/catalogo">Catálogo</Link></li>
              <li><Link to="/novedades">Novedades</Link></li>
              <li><Link to="/contacto">Contacto</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Contacto</h4>
            <p>Email: info@lespritduvin.pe</p>
            <p>Teléfono: +51 XXX XXX XXX</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {currentYear} L'Esprit du Vin Perú. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
