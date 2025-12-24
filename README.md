# 🛍️ Computron - Catálogo Digital de Productos

## 👨‍💻 Autor

**Desarrollado por:** Luis Cueva

---

## 📋 Descripción

Computron es un catálogo digital moderno de productos tecnológicos. Es una aplicación web que permite a los usuarios explorar, buscar y gestionar productos de hardware y accesorios informáticos de manera intuitiva y eficiente.

### Características Principales

- 🛍️ **Catálogo Completo**: Visualización de productos con imágenes, precios y categorías
- 🔍 **Búsqueda Avanzada**: Sistema de búsqueda en tiempo real con preview de resultados
- 🛒 **Carrito de Compras**: Gestión de productos con persistencia en localStorage
- 📱 **Diseño Responsive**: Adaptado para dispositivos móviles, tablets y escritorio
- 🎨 **UI Moderna**: Interfaz diseñada con Tailwind CSS y animaciones suaves
- 💬 **Integración WhatsApp**: Contacto directo vía WhatsApp para consultas y pedidos
- 🏷️ **Sistema de Filtros**: Filtrado por categoría, precio y búsqueda de texto
- 📂 **Categorías Dinámicas**: Organización automática de productos por categorías

---

## 🛠️ Tecnologías Utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Estilos y animaciones
- **JavaScript (ES6+)** - Lógica de la aplicación
- **Tailwind CSS v4.1.18** - Framework de utilidades CSS
- **Google Fonts** - Tipografías (Inter, Montserrat)

---

## 📁 Estructura del Proyecto

```
tienda/
│
├── 📄 index.html              # Página principal
├── 📄 tienda.html             # Página de catálogo completo
├── 📄 producto.html           # Página de detalle de producto
├── 📄 LICENSE                 # Licencia MIT
│
├── 📦 src/
│   ├── 📂 assets/            # Recursos estáticos
│   │   ├── images/           # Imágenes de banners y categorías
│   │   └── productos/        # Imágenes de productos por categoría
│   │
│   ├── 📂 components/        # Componentes HTML reutilizables
│   │   ├── header.html
│   │   ├── card.html
│   │   ├── product_detail.html
│   │   ├── cart_sidebar.html
│   │   └── ...
│   │
│   ├── 📂 data/              # Archivos de configuración JSON
│   │   ├── products.json
│   │   ├── hero-config.json
│   │   ├── categories-config.json
│   │   ├── promo-config.json
│   │   ├── technology-config.json
│   │   ├── faq-config.json
│   │   └── social-config.json
│   │
│   ├── 📂 js/                # Archivos JavaScript
│   │   ├── app.js
│   │   ├── components.js
│   │   ├── ui.js
│   │   ├── cart.js
│   │   ├── filters.js
│   │   └── ...
│   │
│   └── 📂 input.css          # Estilos de entrada para Tailwind
│
├── 📦 dist/
│   └── output.css            # CSS compilado de Tailwind
│
└── 📦 docs/                   # Documentación completa
    ├── 00-indice-documentacion.md
    ├── 01-resumen-general.md
    ├── 02-informacion-productos.md
    └── ...
```

---

## 🚀 Instalación y Configuración

### Requisitos Previos

- Node.js (versión 14 o superior)
- npm (viene con Node.js)

### Pasos de Instalación

1. **Clonar o descargar el proyecto**

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Arrancar Tailwind CSS en modo desarrollo:**
   ```bash
   npm run dev
   ```
   
   O usando el comando completo:
   ```bash
   npx @tailwindcss/cli -i ./src/input.css -o ./dist/output.css --watch
   ```

4. **Abrir el proyecto:**
   - Abre `index.html` en tu navegador
   - O usa un servidor local (recomendado)

---

## 📖 Documentación

El proyecto incluye documentación completa en la carpeta `docs/`:

- **00-indice-documentacion.md** - Índice general de toda la documentación
- **01-resumen-general.md** - Visión general del proyecto
- **02-informacion-productos.md** - Cómo agregar y gestionar productos
- **03-agregar-categorias.md** - Cómo crear y configurar categorías
- **04-componentes-promociones.md** - Configuración de banners y promociones
- **05-hero-textos-imagenes.md** - Guía detallada del componente Hero
- **06-componente-tecnologia.md** - Sección de Tecnología
- **07-preguntas-frecuentes.md** - Sistema de FAQs
- **08-redes-sociales-whatsapp.md** - Redes sociales y WhatsApp
- **09-archivos-javascript.md** - Explicación de cada archivo JS
- **10-desarrollo-avanzado.md** - Crear componentes y páginas nuevas

**Empieza por:** `docs/00-indice-documentacion.md`

---

## ⚙️ Configuración Rápida

### Agregar un Producto

1. Edita `src/data/products.json`
2. Agrega el producto siguiendo el formato existente
3. Guarda la imagen en `src/assets/productos/CATEGORIA/`
4. Recarga la página

**Guía completa:** `docs/02-informacion-productos.md`

### Configurar WhatsApp

1. Edita `src/data/social-config.json`
2. Cambia el campo `phoneNumber` con tu número
3. Personaliza los mensajes si deseas
4. Guarda y recarga

**Guía completa:** `docs/08-redes-sociales-whatsapp.md`

### Agregar un Banner

1. Prepara una imagen (1920x600 píxeles)
2. Guárdala en `src/assets/images/`
3. Edita `src/data/hero-config.json`
4. Agrega el nuevo banner

**Guía completa:** `docs/05-hero-textos-imagenes.md`

---

## 🎨 Personalización

### Colores Principales

El proyecto usa estos colores principales (configurables en Tailwind):

- **Primario:** `#351A81` (Morado)
- **Secundario:** `#4a24b3` (Morado claro)
- **Éxito:** `#25D366` (Verde WhatsApp)
- **Fondo:** `#F9FAFB` (Gris claro)

### Fuentes

- **Principal:** Inter (Google Fonts)
- **Títulos:** Montserrat (Google Fonts)

---

## 📝 Scripts Disponibles

```bash
# Desarrollo - Compila Tailwind en modo watch
npm run dev

# Producción - Compila y minifica CSS
npm run build
```

---

## 📂 Archivos de Configuración

Todos los datos se configuran mediante archivos JSON en `src/data/`:

| Archivo | Descripción |
|---------|-------------|
| `products.json` | Base de datos de productos |
| `hero-config.json` | Banners del carrusel principal |
| `categories-config.json` | Categorías destacadas |
| `promo-config.json` | Sección promocional |
| `technology-config.json` | Sección de Tecnología |
| `faq-config.json` | Preguntas Frecuentes |
| `social-config.json` | Redes sociales y WhatsApp |

**No necesitas modificar código JavaScript** - Todo se configura desde estos archivos JSON.

---

## 🔧 Desarrollo

### Crear una Página Nueva

1. Copia la estructura de `index.html`
2. Personaliza el contenido
3. Incluye los scripts necesarios
4. Agrega al menú si es necesario

**Guía completa:** `docs/10-desarrollo-avanzado.md`

### Crear un Componente Nuevo

1. Crea `src/components/mi-componente.html`
2. Escribe el HTML del componente
3. Agrega contenedor en la página: `<div id="mi-componente-root"></div>`
4. Conecta en `src/js/app.js`

**Guía completa:** `docs/10-desarrollo-avanzado.md`

---

## 📱 Características Técnicas

### Responsive Design

- **Móvil:** Optimizado para pantallas pequeñas
- **Tablet:** Diseño adaptativo
- **Desktop:** Experiencia completa

### Performance

- Carga asíncrona de componentes
- Lazy loading de imágenes
- CSS optimizado con Tailwind
- LocalStorage para persistencia del carrito

### Compatibilidad

- Navegadores modernos (Chrome, Firefox, Safari, Edge)
- Soporte para dispositivos móviles
- Funciona sin conexión (después de la carga inicial)

---

## 🐛 Solución de Problemas

### Los estilos no se aplican

1. Verifica que Tailwind esté corriendo: `npm run dev`
2. Verifica que `dist/output.css` exista
3. Limpia la caché del navegador (Ctrl + F5)

### Los productos no aparecen

1. Verifica que `src/data/products.json` tenga productos
2. Revisa la consola del navegador (F12) para errores
3. Verifica que las rutas de imágenes sean correctas

### El carrito no funciona

1. Verifica que `cart.js` esté cargado en el HTML
2. Revisa la consola del navegador para errores
3. Verifica que `cart_sidebar.html` exista

**Más ayuda:** Revisa la documentación en `docs/` o la sección de errores comunes en cada guía.

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

**Copyright (c) 2025 Luis Cueva**

---

## 🙏 Agradecimientos

- Tailwind CSS por el framework de utilidades
- Google Fonts por las tipografías
- Comunidad de desarrolladores por las herramientas open source

---

## 📞 Soporte

Para preguntas o soporte, consulta la documentación completa en la carpeta `docs/`.

---

## 🎯 Próximos Pasos

1. **Lee la documentación:** Empieza con `docs/00-indice-documentacion.md`
2. **Configura tus productos:** Sigue `docs/02-informacion-productos.md`
3. **Personaliza el diseño:** Usa `docs/10-desarrollo-avanzado.md`
4. **Agrega contenido:** Configura banners, categorías y más

---

**¡Disfruta usando Computron!** 🚀

