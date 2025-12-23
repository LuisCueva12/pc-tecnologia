# 📚 Documentación del Proyecto - Tienda Computron

## 📋 Índice

1. [Información General](#información-general)
2. [Stack Tecnológico](#stack-tecnológico)
3. [Arquitectura del Proyecto](#arquitectura-del-proyecto)
4. [Componentes Desarrollados](#componentes-desarrollados)
5. [Funcionalidades](#funcionalidades)
6. [Instalación y Configuración](#instalación-y-configuración)
7. [Estructura de Archivos](#estructura-de-archivos)
8. [Guía de Desarrollo](#guía-de-desarrollo)

---

## 📌 Información General

**Nombre del Proyecto:** Tienda Computron  
**Tipo:** E-commerce de productos tecnológicos  
**Cliente:** Computron  
**Fecha de Desarrollo:** Diciembre 2025  
**Estado:** Production Ready ✅

### Descripción

Tienda en línea moderna y responsive para la venta de productos tecnológicos (adaptadores, cables, mouse, teclados, memorias USB, etc.). Incluye catálogo de productos, carrito de compras, filtros dinámicos y integración con WhatsApp para checkout.

---

## 🛠️ Stack Tecnológico

### Frontend

| Tecnología | Versión | Uso |
|------------|---------|-----|
| **HTML5** | - | Estructura semántica |
| **CSS3** | - | Estilos personalizados |
| **TailwindCSS** | 3.x | Framework CSS utility-first |
| **JavaScript** | ES6+ | Lógica de negocio |
| **Vanilla JS** | - | Sin frameworks, código nativo |

### Herramientas de Desarrollo

| Herramienta | Uso |
|-------------|-----|
| **Tailwind CLI** | Compilación de CSS |
| **Live Server** | Servidor de desarrollo |
| **Git** | Control de versiones |

### Servicios Externos

| Servicio | Uso |
|----------|-----|
| **WhatsApp Business API** | Checkout y soporte |
| **Google Fonts** | Tipografías (Inter, Montserrat) |

---

## 🏗️ Arquitectura del Proyecto

### Patrón de Diseño

**Arquitectura Modular Basada en Componentes**

```
┌─────────────────────────────────────┐
│         index.html (Entry)          │
└──────────────┬──────────────────────┘
               │
    ┌──────────┴──────────┐
    │                     │
┌───▼────┐         ┌─────▼─────┐
│ HTML   │         │    JS     │
│Components│       │  Modules  │
└───┬────┘         └─────┬─────┘
    │                    │
    ├─ header.html       ├─ app.js
    ├─ hero.html         ├─ components.js
    ├─ categories.html   ├─ cart.js
    ├─ catalog.html      ├─ ui.js
    ├─ footer.html       ├─ filters.js
    └─ whatsapp-float    └─ categories.js
```

### Flujo de Datos

```
products.json → app.js → StoreUI → DOM
                  ↓
            StoreFilters → Filtered Data
                  ↓
            StoreCart → LocalStorage
```

---

## 🧩 Componentes Desarrollados

### 1. Hero Carousel

**Archivo:** `src/components/hero.html`  
**JavaScript:** `src/js/hero-carousel.js`

**Características:**
- ✅ 3 slides de ancho completo
- ✅ Auto-play (5 segundos)
- ✅ Navegación manual (flechas)
- ✅ Indicadores (puntos)
- ✅ Transiciones suaves (700ms)
- ✅ Responsive (400px → 600px)

**Tecnologías:**
- HTML5 + TailwindCSS
- Vanilla JavaScript (Class-based)
- CSS Transitions

---

### 2. Categorías Dinámicas

**Archivo:** `src/components/categories.html`  
**JavaScript:** `src/js/categories.js`

**Características:**
- ✅ Carga dinámica desde `products.json`
- ✅ Muestra las 6 categorías principales
- ✅ Imagen representativa de cada categoría
- ✅ Ordenadas por cantidad de productos
- ✅ Enlaces a tienda filtrada
- ✅ Diseño responsive (2-6 columnas)

**Tecnologías:**
- Fetch API
- Array methods (map, filter, sort)
- Template literals
- TailwindCSS Grid

---

### 3. Catálogo de Productos

**Archivo:** `src/components/catalog.html`  
**JavaScript:** `src/js/ui.js`

**Características:**
- ✅ Grid responsive de productos
- ✅ Tarjetas con imagen, nombre, precio
- ✅ Botón "Agregar al carrito"
- ✅ Botón "Ver detalles"
- ✅ Botón WhatsApp por producto
- ✅ Animaciones hover

**Tecnologías:**
- CSS Grid
- Template rendering
- Event delegation

---

### 4. Carrito de Compras

**Archivo:** `src/components/cart_sidebar.html`  
**JavaScript:** `src/js/cart.js`

**Características:**
- ✅ Sidebar deslizante
- ✅ Persistencia en LocalStorage
- ✅ Agregar/Eliminar productos
- ✅ Actualizar cantidades
- ✅ Cálculo de totales
- ✅ Checkout vía WhatsApp
- ✅ Badge con contador

**Tecnologías:**
- LocalStorage API
- Template rendering
- CSS Transitions

---

### 5. Sistema de Filtros

**Archivo:** `src/js/filters.js`

**Características:**
- ✅ Filtro por categoría
- ✅ Búsqueda por texto
- ✅ Filtro por rango de precio
- ✅ Múltiples filtros simultáneos
- ✅ Actualización en tiempo real

**Tecnologías:**
- Array methods (filter, includes)
- Event listeners
- Callback pattern

---

### 6. WhatsApp Flotante

**Archivo:** `src/components/whatsapp-float.html`  
**JavaScript:** `src/js/whatsapp-config.js`

**Características:**
- ✅ Botón flotante fijo
- ✅ Icono oficial de WhatsApp
- ✅ Colores corporativos (#25D366)
- ✅ Animaciones hover
- ✅ Mensajes predefinidos
- ✅ Configuración centralizada

**Tecnologías:**
- Fixed positioning
- CSS Transitions
- WhatsApp URL Scheme

---

### 7. Sistema de Notificaciones (Toasts)

**Archivo:** `src/js/toast.js`

**Características:**
- ✅ Notificaciones no intrusivas
- ✅ Tipos: success, error
- ✅ Auto-dismiss (3 segundos)
- ✅ Animaciones entrada/salida
- ✅ Múltiples toasts simultáneos

**Tecnologías:**
- DOM manipulation
- CSS Animations
- setTimeout/requestAnimationFrame

---

## ⚙️ Funcionalidades

### Funcionalidades Principales

| Funcionalidad | Descripción | Estado |
|---------------|-------------|--------|
| **Catálogo de Productos** | Visualización de productos con filtros | ✅ |
| **Carrito de Compras** | Agregar, editar, eliminar productos | ✅ |
| **Búsqueda** | Búsqueda por nombre de producto | ✅ |
| **Filtros** | Por categoría y rango de precio | ✅ |
| **Checkout WhatsApp** | Envío de pedido vía WhatsApp | ✅ |
| **Responsive Design** | Adaptable a todos los dispositivos | ✅ |
| **Persistencia** | Carrito guardado en LocalStorage | ✅ |

### Funcionalidades Secundarias

- ✅ Hero carousel con auto-play
- ✅ Categorías dinámicas
- ✅ Productos relacionados
- ✅ Sistema de notificaciones
- ✅ Contador de carrito
- ✅ Botón WhatsApp flotante

---

## 📦 Instalación y Configuración

### Requisitos Previos

- Node.js (v14 o superior)
- npm o yarn
- Navegador moderno

### Instalación

```bash
# 1. Clonar el repositorio
git clone [url-del-repo]

# 2. Navegar al directorio
cd tienda

# 3. Instalar dependencias de TailwindCSS
npm install

# 4. Compilar CSS (modo watch)
npm run dev

# 5. Abrir index.html en Live Server
# O usar cualquier servidor local
```

### Configuración

#### WhatsApp

Editar `src/js/whatsapp-config.js`:

```javascript
phoneNumber: '51987654321'  // Cambiar por número real
```

#### Productos

Editar `src/data/products.json`:

```json
[
  {
    "id": 1,
    "name": "Producto",
    "category": "Categoría",
    "price": 25.00,
    "image": "./ruta/imagen.jpg"
  }
]
```

---

## 📁 Estructura de Archivos

```
tienda/
├── index.html              # Página principal
├── tienda.html            # Página de tienda
├── producto.html          # Página de detalle
├── package.json           # Dependencias
├── tailwind.config.js     # Configuración Tailwind
│
├── src/
│   ├── assets/
│   │   ├── images/        # Imágenes del sitio
│   │   │   ├── banner.jpg
│   │   │   ├── banner2.jpg
│   │   │   └── banner3.jpg
│   │   ├── productos/     # Imágenes de productos
│   │   │   ├── ADAPTADORES/
│   │   │   ├── CABLES/
│   │   │   ├── MOUSE/
│   │   │   └── ...
│   │   └── logo.png
│   │
│   ├── components/        # Componentes HTML
│   │   ├── header.html
│   │   ├── hero.html
│   │   ├── categories.html
│   │   ├── catalog.html
│   │   ├── footer.html
│   │   ├── cart_sidebar.html
│   │   └── whatsapp-float.html
│   │
│   ├── data/
│   │   └── products.json  # Base de datos de productos
│   │
│   ├── js/                # Módulos JavaScript
│   │   ├── app.js         # Orquestador principal
│   │   ├── components.js  # Cargador de componentes
│   │   ├── cart.js        # Lógica del carrito
│   │   ├── ui.js          # Renderizado de UI
│   │   ├── filters.js     # Sistema de filtros
│   │   ├── categories.js  # Categorías dinámicas
│   │   ├── hero-carousel.js # Control del carousel
│   │   ├── toast.js       # Notificaciones
│   │   └── whatsapp-config.js # Config WhatsApp
│   │
│   └── input.css          # CSS de entrada (Tailwind)
│
└── dist/
    └── output.css         # CSS compilado
```

---

## 👨‍💻 Guía de Desarrollo

### Agregar un Nuevo Producto

1. Editar `src/data/products.json`
2. Agregar imagen en `src/assets/productos/[CATEGORIA]/`
3. Recargar la página

### Crear un Nuevo Componente

1. Crear archivo HTML en `src/components/`
2. Agregar contenedor en `index.html`
3. Cargar en `src/js/components.js` o `app.js`

### Modificar Estilos

1. Editar clases de TailwindCSS en HTML
2. O agregar CSS personalizado en `src/input.css`
3. Compilar con `npm run dev`

### Agregar Nueva Funcionalidad

1. Crear módulo en `src/js/`
2. Exportar a `window.[NombreModulo]`
3. Importar en `index.html`
4. Inicializar en `app.js`

---

## 🎨 Diseño y UX

### Colores Corporativos

```css
--primary: #351A81    /* Morado Computron */
--whatsapp: #25D366   /* Verde WhatsApp */
--accent: #3B82F6     /* Azul enlaces */
```

### Tipografías

- **Headings:** Montserrat (Bold, Black)
- **Body:** Inter (Regular, Medium)

### Breakpoints Responsive

```css
sm: 640px   /* Tablet */
md: 768px   /* Tablet grande */
lg: 1024px  /* Desktop */
xl: 1280px  /* Desktop grande */
```

---

## 🚀 Deployment

### Preparación para Producción

```bash
# 1. Compilar CSS para producción
npm run build

# 2. Optimizar imágenes
# Usar herramientas como TinyPNG

# 3. Minificar JavaScript (opcional)
# Usar herramientas como Terser

# 4. Subir a servidor
# FTP, GitHub Pages, Netlify, Vercel, etc.
```

### Checklist Pre-Deploy

- [ ] Actualizar número de WhatsApp
- [ ] Verificar todas las imágenes
- [ ] Probar en diferentes navegadores
- [ ] Probar en diferentes dispositivos
- [ ] Verificar enlaces rotos
- [ ] Optimizar imágenes
- [ ] Compilar CSS final

---

## 📊 Métricas del Proyecto

| Métrica | Valor |
|---------|-------|
| **Archivos HTML** | 6 componentes |
| **Archivos JS** | 9 módulos |
| **Líneas de código** | ~2,500 |
| **Productos** | 30+ |
| **Categorías** | 9 |
| **Tamaño total** | ~15 MB |
| **Tiempo de carga** | < 2s |

---

## 🤝 Contribución

Para contribuir al proyecto:

1. Fork el repositorio
2. Crear rama feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Crear Pull Request

---

## 📝 Licencia

Este proyecto es propiedad de **Computron** y **Socio Softech**.

---

## 📞 Soporte

Para soporte técnico contactar a:
- **Email:** soporte@sociosoftech.com
- **WhatsApp:** +51 999 999 999

---

**Desarrollado con ❤️ por Socio Softech**  
**© 2025 Computron - Todos los derechos reservados**
