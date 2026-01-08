// Servicio para manejar el contenido del sitio
// En producción, estos datos vendrían de una API

// Simulación de almacenamiento local (en producción sería una API)
let homeContent = {
  slides: [
    {
      title: 'Vinos de Excelencia',
      subtitle: 'Descubre nuestra selección exclusiva',
      image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=1200',
      buttonText: 'Ver Catálogo',
      buttonLink: '/catalogo'
    }
  ],
  welcomeMessage: 'Bienvenidos a L\'Esprit du Vin Perú, donde la pasión por los vinos se encuentra con la excelencia. Ofrecemos una cuidadosa selección de los mejores vinos del mundo.',
  sections: [
    {
      title: 'Nuestro Catálogo',
      description: 'Explora nuestra selección de vinos premium',
      image: 'https://images.unsplash.com/photo-1506377247727-2a5f3b1a0b4a?w=600',
      buttonText: 'Ver Catálogo',
      link: '/catalogo'
    },
    {
      title: 'Sobre Nosotros',
      description: 'Conoce nuestra historia y filosofía',
      image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600',
      buttonText: 'Saber Más',
      link: '/nosotros'
    }
  ]
}

let nosotrosContent = {
  historia: 'L\'Esprit du Vin Perú nació con la pasión por compartir los mejores vinos del mundo. Desde nuestros inicios, nos hemos dedicado a seleccionar cuidadosamente cada botella, buscando siempre la excelencia y la calidad que nuestros clientes merecen.',
  filosofia: 'Creemos que cada vino cuenta una historia única. Nuestra filosofía se basa en la búsqueda constante de vinos excepcionales que reflejen la tradición, el terroir y la pasión de sus creadores.',
  valores: [
    {
      titulo: 'Excelencia',
      descripcion: 'Buscamos siempre la más alta calidad en cada selección',
      icono: '★'
    },
    {
      titulo: 'Confianza',
      descripcion: 'Construimos relaciones duraderas basadas en la transparencia',
      icono: '✓'
    },
    {
      titulo: 'Pasión',
      descripcion: 'Amamos lo que hacemos y se refleja en nuestro trabajo',
      icono: '❤'
    },
    {
      titulo: 'Compromiso',
      descripcion: 'Nos comprometemos con nuestros clientes y proveedores',
      icono: '🌍'
    }
  ],
  imagen: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800'
}

let catalogoContent = {
  pdfUrl: '', // URL del PDF del catálogo
  descripcion: 'Nuestro catálogo incluye una cuidadosa selección de vinos de las mejores bodegas del mundo. Cada botella ha sido elegida por su calidad excepcional.',
  vinos: [
    {
      nombre: 'Vino Tinto Reserva',
      bodega: 'Bodega Ejemplo',
      pais: 'Francia',
      descripcion: 'Un vino elegante con notas de frutos rojos',
      ano: '2018',
      imagen: 'https://images.unsplash.com/photo-1506377247727-2a5f3b1a0b4a?w=400'
    }
  ]
}

let novedades = [
  {
    titulo: 'Nueva Colección de Vinos',
    descripcion: 'Descubre nuestra nueva selección de vinos premium para esta temporada.',
    contenido: 'Estamos emocionados de presentar nuestra nueva colección...',
    fecha: new Date().toISOString(),
    categoria: 'Noticias',
    imagen: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600'
  }
]

let contactoData = {
  direccion: 'Lima, Perú',
  email: 'info@lespritduvin.pe',
  telefono: '+51 XXX XXX XXX',
  horario: 'Lunes a Viernes: 9:00 AM - 6:00 PM',
  whatsapp: '51999999999',
  mapaUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3901.7159388!2d-77.042792!3d-12.046374!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDAyJzQ2LjkiUyA3N8KwMDInMzQuMCJX!5e0!3m2!1ses!2spe!4v1234567890'
}

// Funciones para obtener contenido
export const getHomeContent = () => {
  const stored = localStorage.getItem('homeContent')
  return stored ? JSON.parse(stored) : homeContent
}

export const saveHomeContent = (content) => {
  localStorage.setItem('homeContent', JSON.stringify(content))
  homeContent = content
}

export const getNosotrosContent = () => {
  const stored = localStorage.getItem('nosotrosContent')
  return stored ? JSON.parse(stored) : nosotrosContent
}

export const saveNosotrosContent = (content) => {
  localStorage.setItem('nosotrosContent', JSON.stringify(content))
  nosotrosContent = content
}

export const getCatalogoContent = () => {
  const stored = localStorage.getItem('catalogoContent')
  return stored ? JSON.parse(stored) : catalogoContent
}

export const saveCatalogoContent = (content) => {
  localStorage.setItem('catalogoContent', JSON.stringify(content))
  catalogoContent = content
}

export const getNovedades = () => {
  const stored = localStorage.getItem('novedades')
  return stored ? JSON.parse(stored) : novedades
}

export const saveNovedades = (items) => {
  localStorage.setItem('novedades', JSON.stringify(items))
  novedades = items
}

export const addNovedad = (novedad) => {
  const current = getNovedades()
  const updated = [{ ...novedad, fecha: new Date().toISOString() }, ...current]
  saveNovedades(updated)
  return updated
}

export const updateNovedad = (index, novedad) => {
  const current = getNovedades()
  current[index] = { ...novedad, fecha: current[index].fecha }
  saveNovedades(current)
  return current
}

export const deleteNovedad = (index) => {
  const current = getNovedades()
  current.splice(index, 1)
  saveNovedades(current)
  return current
}

export const getContactoData = () => {
  const stored = localStorage.getItem('contactoData')
  return stored ? JSON.parse(stored) : contactoData
}

export const saveContactoData = (data) => {
  localStorage.setItem('contactoData', JSON.stringify(data))
  contactoData = data
}
