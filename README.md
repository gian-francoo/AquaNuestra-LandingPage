# Aqua Nuestra

Sitio web estático para una marca de agua ozonizada y hielo premium, con landing page, catálogo de productos y panel de gestión de pedidos.

## Descripción

Aqua Nuestra es una web de presentación comercial con: 
- página principal responsive en español,
- catálogo de productos y llamada a la acción para pedidos,
- panel administrativo de pedidos con creación, edición y eliminación,
- acceso a intranet mediante login simple,
- almacenamiento local de pedidos en `localStorage`.

El proyecto está diseñado para funcionar como un sitio estático sin backend, usando HTML, CSS y JavaScript.

## Estructura del proyecto

- `index.html` - Página principal y landing page.
- `css/styles.css` - Estilos principales del sitio.
- `css/panel.css` - Estilos del panel administrativo y del área de intranet.
- `js/main.js` - Lógica de interacción de la landing page (navbar, tema, animaciones, Swiper, contadores, etc.).
- `js/pedidos.js` - Lógica del panel de pedidos y almacenamiento en `localStorage`.
- `pages/login.html` - Página de login para acceder a la intranet.
- `pages/pedidos.html` - Panel de gestión de pedidos.
- `img/` - Imágenes y assets del sitio.

## Características

- Menú responsive y navegación interna.
- Tema claro/oscuro con preferencia de usuario guardada.
- Slider de productos con Swiper.js.
- Animaciones de partículas y visuales con Three.js.
- Flutter visual y contadores de estadísticas.
- Interfaz de administración de pedidos con DataTables.
- Login simple usando `sessionStorage` y `localStorage`.
- Datos de pedidos persistentes en el navegador.

## Dependencias externas

El proyecto usa recursos CDN para varias dependencias:

- Google Fonts
- Swiper.js
- Three.js
- particles.js
- Bootstrap 5 (en el panel de administración)
- Font Awesome
- DataTables
- jQuery

## Cómo usarlo

### Opción 1: Abrir directamente

1. Abrir `index.html` en el navegador.
2. Usar el menú para navegar entre secciones y realizar pedidos.

### Opción 2: Servidor local recomendado

Para evitar restricciones de navegación de archivos locales, usa un servidor HTTP simple.

Ejemplo con Python:

```bash
cd "f:\integrador web\Trabajo final\AQ17\AquaNuestra"
python -m http.server 8000
```

Luego abrir `http://localhost:8000`.

## Intranet y panel de pedidos

1. Navegar a `pages/login.html`.
2. El login es un guard simple, no hay autenticación real.
3. Después del login, el panel `pages/pedidos.html` muestra los pedidos guardados en `localStorage`.

## Notas importantes

- No hay backend ni base de datos remota.
- Los pedidos se guardan localmente en el navegador del usuario.
- Si se necesita una versión real con servidor, se recomienda integrar un backend y migrar `localStorage` a una API REST.

## Mejora recomendada

- Agregar validación de credenciales real en el login.
- Migrar el almacenamiento de pedidos a un servidor.
- Optimizar las rutas de imágenes y el rendimiento de la landing page.
