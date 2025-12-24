# 💻 Archivos JavaScript - Qué Hace Cada Uno

## 🎯 Introducción

Este documento explica qué hace cada archivo JavaScript del proyecto. Los archivos están organizados por funcionalidad y trabajan juntos para hacer funcionar la tienda. Esta guía te ayudará a entender cómo funciona el código sin necesidad de ser programador.

---

## 📁 Ubicación de los Archivos

Todos los archivos JavaScript están en:
```
src/js/
```

---

## 📋 Archivos JavaScript del Proyecto

### 🔧 1. app.js - Archivo Principal

**¿Qué hace?**
- Es el archivo principal que inicia toda la aplicación
- Coordina la carga de componentes y módulos
- Carga los productos desde `products.json`
- Decide qué mostrar según la página (tienda, producto, catálogo)
- Inicializa todos los módulos necesarios

**Funciones principales:**
- Carga componentes HTML (header, carrito, etc.)
- Carga los productos del catálogo
- Inicializa el buscador
- Configura los filtros de la tienda
- Muestra productos destacados en la página principal
- Muestra productos relacionados en la página de detalle

**¿Cuándo se ejecuta?**
- Se ejecuta automáticamente cuando la página carga
- Es el primero en ejecutarse después de cargar el HTML

**Dependencias:**
- Necesita que otros módulos estén cargados (ComponentLoader, StoreUI, StoreFilters)

**No necesitas modificarlo** a menos que quieras cambiar la lógica principal de la aplicación.

---

### 🧩 2. components.js - Cargador de Componentes

**¿Qué hace?**
- Carga componentes HTML desde archivos separados
- Inserta el HTML de los componentes en la página
- Permite reutilizar código HTML en múltiples páginas

**Funciones principales:**
- `loadComponent()` - Carga un componente individual
- `loadAll()` - Carga múltiples componentes a la vez

**Componentes que carga:**
- Header (navegación)
- Catálogo
- Productos más vendidos
- Botón flotante de WhatsApp
- Layout de la tienda

**Ejemplo de uso:**
```javascript
// Carga el header en el elemento con id "navbar-root"
ComponentLoader.loadComponent('navbar-root', './src/components/header.html')
```

**¿Cuándo se usa?**
- Automáticamente cuando la página carga
- Permite mantener el código HTML organizado en archivos separados

**No necesitas modificarlo** - Funciona automáticamente.

---

### 🎨 3. ui.js - Interfaz de Usuario

**¿Qué hace?**
- Maneja la visualización de productos en la página
- Carga las plantillas HTML de productos (tarjetas y detalles)
- Rellena las plantillas con datos de productos
- Muestra productos en grids (cuadrículas)
- Renderiza categorías en los filtros

**Funciones principales:**
- `init()` - Carga las plantillas HTML
- `renderGrid()` - Muestra productos en una cuadrícula
- `fillCardTemplate()` - Rellena la plantilla de tarjeta de producto
- `renderProductDetail()` - Muestra la página de detalle de producto
- `renderCategories()` - Muestra las categorías en los filtros

**¿Qué plantillas usa?**
- `card.html` - Para mostrar productos en listas
- `product_detail.html` - Para mostrar un producto completo

**Ejemplo:**
Cuando ves una tarjeta de producto, este archivo toma la plantilla `card.html` y reemplaza `{{name}}`, `{{price}}`, etc. con los datos reales del producto.

**No necesitas modificarlo** a menos que quieras cambiar cómo se muestran los productos.

---

### 🛒 4. cart.js - Carrito de Compras

**¿Qué hace?**
- Gestiona el carrito de compras
- Guarda productos en el carrito (localStorage)
- Muestra el sidebar del carrito
- Actualiza la cantidad de productos en el badge
- Calcula el total del carrito
- Permite agregar, quitar y actualizar cantidades

**Funciones principales:**
- `init()` - Carga el carrito guardado
- `add()` - Agrega un producto al carrito
- `remove()` - Quita un producto del carrito
- `update()` - Actualiza la cantidad de un producto
- `toggle()` - Abre/cierra el sidebar del carrito
- `renderItems()` - Muestra los productos en el carrito
- `getTotal()` - Calcula el total a pagar

**¿Dónde guarda los datos?**
- Usa `localStorage` del navegador
- Los productos se guardan automáticamente
- Persisten aunque cierres el navegador

**¿Cuándo se usa?**
- Cuando haces clic en "Agregar al Carrito"
- Cuando abres el carrito desde el icono del header
- Cuando cambias cantidades en el carrito

**No necesitas modificarlo** - Funciona automáticamente.

---

### 🔍 5. filters.js - Filtros de Productos

**¿Qué hace?**
- Maneja los filtros de la tienda (categorías, precio, búsqueda)
- Filtra productos según los criterios seleccionados
- Actualiza la lista de productos cuando cambias filtros
- Muestra contadores de productos y categorías seleccionadas

**Funciones principales:**
- `init()` - Inicializa los filtros con los productos
- `applyFilters()` - Aplica los filtros seleccionados
- `setupEventListeners()` - Configura los eventos de los filtros
- `setupSearch()` - Configura la búsqueda en la tienda
- `getUniqueCategories()` - Obtiene lista de categorías únicas
- `clearFilters()` - Limpia todos los filtros

**Filtros que maneja:**
- Por categoría (checkboxes)
- Por precio máximo (slider)
- Por búsqueda (texto)

**¿Cuándo se usa?**
- Cuando marcas/desmarcas una categoría
- Cuando mueves el slider de precio
- Cuando escribes en el buscador de la tienda

**No necesitas modificarlo** - Funciona automáticamente.

---

### 🔎 6. search-preview.js - Vista Previa de Búsqueda

**¿Qué hace?**
- Muestra resultados de búsqueda mientras escribes
- Aparece debajo del campo de búsqueda
- Muestra hasta 5 productos que coinciden con tu búsqueda
- Funciona en escritorio y móvil

**Funciones principales:**
- `init()` - Inicializa el buscador con los productos
- `handleSearch()` - Busca productos mientras escribes
- `showPreview()` - Muestra los resultados
- `hidePreview()` - Oculta los resultados

**¿Cuándo se usa?**
- Cuando escribes en el campo de búsqueda del header
- Muestra resultados en tiempo real
- Al hacer clic en un resultado, te lleva a ese producto

**Características:**
- Busca en nombre y categoría del producto
- Muestra máximo 5 resultados
- Se oculta automáticamente al hacer clic fuera

**No necesitas modificarlo** - Funciona automáticamente.

---

### 📱 7. header.js - Funcionalidad del Header

**¿Qué hace?**
- Maneja el menú móvil (abrir/cerrar)
- Controla la búsqueda en móvil
- Gestiona la navegación responsive

**Funciones principales:**
- `initHeader()` - Inicializa todas las funcionalidades del header
- Maneja el menú hamburguesa en móvil
- Controla la barra de búsqueda móvil

**¿Cuándo se usa?**
- Cuando abres el menú en móvil
- Cuando usas la búsqueda en dispositivos móviles
- Automáticamente al cargar la página

**No necesitas modificarlo** - Funciona automáticamente.

---

### 💬 8. whatsapp-config.js - Configuración de WhatsApp

**¿Qué hace?**
- Define la configuración base de WhatsApp
- Genera los links de WhatsApp con mensajes
- Se actualiza con los datos de `social-config.json`

**Funciones principales:**
- `generateURL()` - Crea el link de WhatsApp con el mensaje
- `messages` - Define los mensajes por defecto

**Mensajes que maneja:**
- Mensaje general
- Mensaje de consulta de producto
- Mensaje de pedido (checkout)

**¿Cuándo se usa?**
- Cuando haces clic en cualquier botón de WhatsApp
- Genera automáticamente el link con el mensaje correcto

**Nota:** Los valores se pueden sobrescribir desde `social-config.json`.

**No necesitas modificarlo** - Se configura desde `social-config.json`.

---

### 🎠 9. hero-carousel.js - Carrusel del Hero

**¿Qué hace?**
- Controla el carrusel de banners en la página principal
- Cambia automáticamente los slides cada 5 segundos
- Permite navegar con flechas y indicadores
- Maneja las animaciones de transición

**Funciones principales:**
- `init()` - Inicializa el carrusel
- `next()` - Pasa al siguiente slide
- `prev()` - Vuelve al slide anterior
- `goTo()` - Va a un slide específico
- `startAutoplay()` - Inicia el cambio automático

**Características:**
- Cambio automático cada 5 segundos
- Navegación con flechas laterales
- Indicadores en la parte inferior
- Se pausa al pasar el mouse

**¿Cuándo se usa?**
- Automáticamente en la página principal
- Cuando haces clic en las flechas o indicadores

**No necesitas modificarlo** - Funciona automáticamente.

---

### 🖼️ 10. hero-loader.js - Cargador del Hero

**¿Qué hace?**
- Carga la configuración de banners desde `hero-config.json`
- Crea los slides del carrusel dinámicamente
- Inserta las imágenes, textos y botones en el HTML
- Inicializa el carrusel después de cargar

**Funciones principales:**
- `loadHero()` - Carga y renderiza los banners

**¿Qué lee?**
- `src/data/hero-config.json` - Configuración de banners

**¿Cuándo se usa?**
- Automáticamente al cargar la página principal
- Carga los banners configurados en el JSON

**No necesitas modificarlo** - Lee la configuración del JSON.

---

### ⭐ 11. promo-loader.js - Cargador de Promociones

**¿Qué hace?**
- Carga la sección promocional desde `promo-config.json`
- Crea la sección destacada con diseño especial
- Muestra el producto destacado y los botones

**Funciones principales:**
- `loadPromo()` - Carga y renderiza la sección promocional

**¿Qué lee?**
- `src/data/promo-config.json` - Configuración de la promoción

**¿Cuándo se usa?**
- Automáticamente al cargar la página principal
- Muestra la sección promocional configurada

**No necesitas modificarlo** - Lee la configuración del JSON.

---

### 💻 12. technology-loader.js - Cargador de Tecnología

**¿Qué hace?**
- Carga la sección de Tecnología desde `technology-config.json`
- Muestra las categorías destacadas con imágenes
- Renderiza la promoción especial

**Funciones principales:**
- `loadTechnology()` - Carga y renderiza la sección

**¿Qué lee?**
- `src/data/technology-config.json` - Configuración de la sección

**¿Cuándo se usa?**
- Automáticamente al cargar la página principal
- Muestra las categorías y promoción configuradas

**No necesitas modificarlo** - Lee la configuración del JSON.

---

### ❓ 13. faq-loader.js - Cargador de FAQs

**¿Qué hace?**
- Carga las preguntas frecuentes desde `faq-config.json`
- Crea el acordeón interactivo de preguntas
- Muestra el título, subtítulo y sección de contacto

**Funciones principales:**
- `loadFAQ()` - Carga y renderiza las preguntas frecuentes

**¿Qué lee?**
- `src/data/faq-config.json` - Preguntas y respuestas

**¿Cuándo se usa?**
- Automáticamente al cargar la página principal
- Muestra las FAQs configuradas

**No necesitas modificarlo** - Lee la configuración del JSON.

---

### 📱 14. social-loader.js - Cargador de Redes Sociales

**¿Qué hace?**
- Carga la configuración de redes sociales desde `social-config.json`
- Actualiza la configuración de WhatsApp
- Muestra los iconos de redes sociales en el footer

**Funciones principales:**
- `loadSocialConfig()` - Carga y aplica la configuración

**¿Qué lee?**
- `src/data/social-config.json` - Redes sociales y WhatsApp

**¿Qué hace:**
- Actualiza `window.WhatsAppConfig` con los datos del JSON
- Renderiza los iconos de redes sociales en el footer

**¿Cuándo se usa?**
- Automáticamente al cargar cualquier página
- Actualiza los links de redes sociales y WhatsApp

**No necesitas modificarlo** - Lee la configuración del JSON.

---

### 📂 15. categories.js - Categorías Dinámicas

**¿Qué hace?**
- Genera categorías automáticamente desde los productos
- Muestra las 6 categorías con más productos
- Se usa en la página principal para mostrar categorías

**Funciones principales:**
- `loadCategories()` - Carga productos y genera categorías
- `initCategories()` - Inicializa la funcionalidad

**¿Qué lee?**
- `src/data/products.json` - Para obtener las categorías

**¿Cuándo se usa?**
- En la página principal para mostrar categorías
- Genera categorías automáticamente desde los productos

**No necesitas modificarlo** - Funciona automáticamente.

---

### 🔄 16. categories-loader.js - Cargador de Categorías (Config)

**¿Qué hace?**
- Carga categorías desde `categories-config.json`
- Muestra categorías con imágenes personalizadas
- Crea un carrusel horizontal de categorías

**Funciones principales:**
- `loadCategories()` - Carga y renderiza las categorías
- `initCategoriesCarousel()` - Inicializa el carrusel

**¿Qué lee?**
- `src/data/categories-config.json` - Categorías con imágenes

**¿Cuándo se usa?**
- En la página principal para mostrar categorías destacadas
- Muestra las categorías configuradas manualmente

**No necesitas modificarlo** - Lee la configuración del JSON.

---

### 🔔 17. toast.js - Notificaciones

**¿Qué hace?**
- Muestra notificaciones temporales en la pantalla
- Usado para confirmar acciones (ej: "Producto agregado")
- Notificaciones de éxito, error, etc.

**Funciones principales:**
- `success()` - Muestra notificación de éxito
- `error()` - Muestra notificación de error
- `info()` - Muestra notificación informativa

**¿Cuándo se usa?**
- Cuando agregas un producto al carrito
- Para mostrar mensajes al usuario
- Confirmaciones de acciones

**Ejemplo:**
Cuando agregas un producto, aparece un mensaje verde: "Producto agregado correctamente"

**No necesitas modificarlo** - Funciona automáticamente.

---

## 🔗 Cómo Trabajan Juntos

### Flujo de Carga de una Página

1. **HTML se carga** → La página base se muestra
2. **app.js se ejecuta** → Coordina todo
3. **components.js carga componentes** → Inserta header, carrito, etc.
4. **Loaders cargan configuraciones** → Hero, promos, FAQs, etc.
5. **ui.js carga plantillas** → Prepara las plantillas de productos
6. **Productos se cargan** → Desde `products.json`
7. **Módulos se inicializan** → Carrito, filtros, búsqueda
8. **Página lista** → Todo funciona

### Interacción entre Módulos

```
app.js
  ├── ComponentLoader (components.js)
  │   └── Carga header, carrito, etc.
  │
  ├── StoreUI (ui.js)
  │   └── Muestra productos en la página
  │
  ├── StoreCart (cart.js)
  │   └── Gestiona el carrito
  │
  ├── StoreFilters (filters.js)
  │   └── Filtra productos
  │
  └── SearchPreview (search-preview.js)
      └── Búsqueda en tiempo real
```

---

## 📊 Resumen por Funcionalidad

### Archivos de Configuración (Loaders)
Estos archivos leen JSON y crean contenido:
- `hero-loader.js` → Lee `hero-config.json`
- `promo-loader.js` → Lee `promo-config.json`
- `technology-loader.js` → Lee `technology-config.json`
- `faq-loader.js` → Lee `faq-config.json`
- `social-loader.js` → Lee `social-config.json`
- `categories-loader.js` → Lee `categories-config.json`

### Archivos de Funcionalidad
Estos archivos agregan comportamiento:
- `app.js` → Coordina todo
- `components.js` → Carga componentes HTML
- `ui.js` → Muestra productos
- `cart.js` → Gestiona carrito
- `filters.js` → Filtra productos
- `search-preview.js` → Búsqueda en tiempo real
- `header.js` → Menú móvil
- `hero-carousel.js` → Carrusel de banners
- `toast.js` → Notificaciones

### Archivos de Datos
Estos archivos proporcionan datos:
- `whatsapp-config.js` → Configuración base de WhatsApp
- `categories.js` → Genera categorías desde productos

---

## ⚠️ ¿Qué Archivos NO Debes Modificar?

### Archivos que Funcionan Automáticamente:
- ✅ `app.js` - Coordinación principal
- ✅ `components.js` - Carga de componentes
- ✅ `ui.js` - Renderizado de productos
- ✅ `cart.js` - Carrito de compras
- ✅ `filters.js` - Sistema de filtros
- ✅ `search-preview.js` - Búsqueda
- ✅ `header.js` - Funcionalidad del header
- ✅ `hero-carousel.js` - Carrusel
- ✅ `toast.js` - Notificaciones
- ✅ `categories.js` - Categorías dinámicas

### Archivos que Solo Leen Configuración:
- ✅ `hero-loader.js` - Lee `hero-config.json`
- ✅ `promo-loader.js` - Lee `promo-config.json`
- ✅ `technology-loader.js` - Lee `technology-config.json`
- ✅ `faq-loader.js` - Lee `faq-config.json`
- ✅ `social-loader.js` - Lee `social-config.json`
- ✅ `categories-loader.js` - Lee `categories-config.json`

**Conclusión:** No necesitas modificar ningún archivo JavaScript. Todo se configura desde los archivos JSON.

---

## 🎯 ¿Qué Hacer si Algo No Funciona?

### El Carrito No Funciona:
1. Verifica que `cart.js` esté cargado en el HTML
2. Revisa la consola del navegador (F12) para errores
3. Verifica que `cart_sidebar.html` exista

### Los Filtros No Funcionan:
1. Verifica que `filters.js` esté cargado
2. Asegúrate de que `products.json` tenga productos
3. Revisa que los elementos HTML existan

### La Búsqueda No Funciona:
1. Verifica que `search-preview.js` esté cargado
2. Asegúrate de que los productos estén cargados
3. Revisa que los campos de búsqueda existan

### Los Banners No Aparecen:
1. Verifica que `hero-loader.js` esté cargado
2. Revisa que `hero-config.json` exista y tenga datos
3. Verifica que las imágenes existan

---

## 📚 Resumen Final

**Total de Archivos JavaScript:** 17

**Por Tipo:**
- **Loaders (6):** Cargadores de configuración desde JSON
- **Funcionalidad (9):** Lógica de la aplicación
- **Configuración (2):** Datos y configuración base

**Regla de Oro:**
- **No modifiques los archivos JavaScript**
- **Todo se configura desde los archivos JSON**
- **Los JS funcionan automáticamente**

**Si necesitas cambiar algo:**
- Cambia los archivos JSON de configuración
- Los archivos JavaScript leerán los cambios automáticamente

---

**Última Actualización:** 2025


