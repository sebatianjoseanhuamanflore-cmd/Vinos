# L'Esprit du Vin Perú - Sistema Web Completo

Sistema web completo para L'Esprit du Vin Perú, incluyendo página web pública y panel administrativo.

## Tecnologías

- React 18
- React Router DOM
- Vite
- HTML5, CSS3, JavaScript ES6+

## Estructura del Proyecto

```
src/
├── pages/          # Web pública
│   ├── Home.jsx
│   ├── Nosotros.jsx
│   ├── Catalogo.jsx
│   ├── Novedades.jsx
│   └── Contacto.jsx
├── components/     # Componentes reutilizables
│   ├── Header.jsx
│   └── Footer.jsx
├── admin/          # Panel administrativo
│   ├── AdminLogin.jsx
│   ├── AdminDashboard.jsx
│   ├── AdminHome.jsx
│   ├── AdminNosotros.jsx
│   ├── AdminCatalogo.jsx
│   ├── AdminNovedades.jsx
│   ├── AdminContacto.jsx
│   ├── AdminSidebar.jsx
│   └── AuthContext.jsx
├── services/       # Consumo de APIs / mocks
│   └── contentService.js
├── assets/         # Imágenes y recursos
├── styles/         # Estilos globales
│   ├── index.css
│   └── App.css
└── App.jsx         # Componente principal
```

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

El servidor de desarrollo se iniciará en `http://localhost:5173`

## Build

```bash
npm run build
```

## Características

### Web Pública

- **Inicio**: Slider principal con imágenes destacadas, mensaje de bienvenida y secciones destacadas
- **Nosotros**: Historia, filosofía y valores de la empresa
- **Catálogo**: Visualización de vinos con opción de descargar PDF
- **Novedades**: Noticias, eventos y promociones
- **Contacto**: Formulario de contacto, información y mapa de ubicación con botón flotante de WhatsApp

### Panel Administrativo

**Acceso**: `/admin`

**Credenciales por defecto**:

- Usuario: `admin`
- Contraseña: `admin123`

⚠️ **IMPORTANTE**: Cambiar estas credenciales en producción en `src/admin/AuthContext.jsx`

**Funcionalidades**:

- **Dashboard**: Vista general con acceso a todas las secciones
- **Gestión del Home**: Administrar slider, mensaje de bienvenida y secciones destacadas
- **Gestión de Nosotros**: Editar historia, filosofía, valores e imagen
- **Gestión del Catálogo**: Subir PDF del catálogo y gestionar lista de vinos
- **Gestión de Novedades**: Crear, editar y eliminar noticias y eventos
- **Gestión de Contacto**: Actualizar información de contacto, WhatsApp y mapa

## Almacenamiento de Datos

Por defecto, el sistema utiliza `localStorage` para almacenar el contenido. En producción, deberás:

1. Reemplazar las funciones en `src/services/contentService.js` con llamadas a tu API
2. Implementar autenticación real en `src/admin/AuthContext.jsx`
3. Configurar un sistema de almacenamiento de archivos (PDF, imágenes)

## Personalización

### Colores

Los colores principales están definidos en `src/styles/index.css` como variables CSS:

- `--color-primary`: #8B1538 (Rojo vino)
- `--color-secondary`: #D4AF37 (Dorado)
- `--color-dark`: #2C2C2C
- `--color-light`: #F5F5F5

### Fuentes

- Primaria: Georgia, Times New Roman (serif)
- Secundaria: Arial, Helvetica (sans-serif)

## Notas de Desarrollo

- El sistema está preparado para integrarse con un backend REST o GraphQL
- Todos los contenidos son gestionables desde el panel administrativo
- El diseño es completamente responsive (móvil, tablet, desktop)
- Las imágenes utilizan URLs externas (Unsplash) como placeholder - reemplazar con tus propias imágenes

## Próximos Pasos

1. Integrar con backend real
2. Implementar sistema de subida de archivos
3. Agregar validaciones más robustas
4. Implementar sistema de usuarios y permisos
5. Agregar analytics y tracking
