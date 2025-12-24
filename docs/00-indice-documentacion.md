# 📚 Índice de Documentación - Guía Completa

## 👨‍💻 Información del Proyecto

**Desarrollador y Autor:** Luis Cueva

Este proyecto fue desarrollado por Luis Cueva. La documentación fue creada para facilitar el uso y mantenimiento del sistema.

---

## 🎯 Introducción

Esta es la documentación completa del proyecto de tienda online. Cada archivo explica una parte específica del sistema y cómo configurarla. Esta guía te ayudará a encontrar rápidamente la información que necesitas.

---

## 📋 Archivos de Documentación

### 📄 01-resumen-general.md
**¿Qué hace este archivo?**
- Proporciona una visión general completa del proyecto
- Explica la estructura de carpetas y archivos
- Describe la arquitectura y tecnologías usadas
- Lista los módulos principales y sus funciones
- Incluye estadísticas del proyecto

**¿Cuándo leerlo?**
- Cuando quieras entender cómo está organizado el proyecto
- Para conocer la estructura de archivos y carpetas
- Para entender qué tecnologías se usan
- Como punto de partida para entender todo el sistema

**Contenido principal:**
- Descripción del proyecto
- Stack tecnológico
- Estructura de directorios
- Arquitectura del sistema
- Módulos principales
- Estadísticas del proyecto

---

### 📄 02-informacion-productos.md
**¿Qué hace este archivo?**
- Explica cómo se estructura la información de productos
- Detalla el formato del archivo `products.json`
- Muestra cómo se cargan y renderizan los productos
- Incluye guía paso a paso para agregar productos nuevos
- Explica el sistema de plantillas (templates)

**¿Cuándo leerlo?**
- Cuando necesites agregar un producto nuevo
- Para entender cómo se estructura la información de productos
- Para saber dónde guardar las imágenes de productos
- Cuando quieras modificar información de productos existentes

**Contenido principal:**
- Estructura del archivo `products.json`
- Campos de cada producto (id, name, description, category, price, image)
- Cómo se cargan los productos
- Sistema de plantillas (card.html, product_detail.html)
- Guía para agregar productos nuevos
- Organización de imágenes

---

### 📄 03-agregar-categorias.md
**¿Qué hace este archivo?**
- Explica cómo funcionan las categorías en el sistema
- Muestra dos formas de agregar categorías (automática y manual)
- Detalla cómo crear carpetas para imágenes de categorías
- Explica cómo mostrar categorías en la página principal
- Incluye errores comunes y soluciones

**¿Cuándo leerlo?**
- Cuando necesites crear una categoría nueva
- Para entender cómo se organizan las categorías
- Cuando quieras mostrar una categoría en la página principal
- Para resolver problemas con categorías

**Contenido principal:**
- Qué es una categoría
- Método automático (al agregar productos)
- Método manual (categories-config.json)
- Crear carpetas para imágenes
- Configurar categorías en página principal
- Errores comunes y soluciones

---

### 📄 04-componentes-promociones.md
**¿Qué hace este archivo?**
- Explica cómo configurar los banners promocionales
- Detalla dos tipos de promociones: Hero Banners y Sección Promocional
- Muestra cómo preparar y usar imágenes para promociones
- Incluye guía para configurar textos y botones
- Explica cómo funcionan los carruseles de banners

**¿Cuándo leerlo?**
- Cuando quieras agregar un banner promocional nuevo
- Para configurar la sección promocional destacada
- Cuando necesites cambiar textos o imágenes de promociones
- Para entender cómo funcionan los banners del carrusel

**Contenido principal:**
- Hero Banners (carrusel principal)
- Sección Promocional destacada
- Preparación de imágenes
- Configuración de textos y botones
- Archivos: hero-config.json y promo-config.json
- Errores comunes y soluciones

---

### 📄 05-hero-textos-imagenes.md
**¿Qué hace este archivo?**
- Guía detallada específica para el componente Hero
- Explica cómo preparar imágenes para los banners
- Detalla cómo configurar textos (título y descripción)
- Muestra cómo configurar botones de acción
- Incluye especificaciones técnicas de imágenes

**¿Cuándo leerlo?**
- Cuando quieras modificar los banners del Hero
- Para entender los requisitos de las imágenes
- Cuando necesites cambiar textos o botones del carrusel
- Para resolver problemas específicos del Hero

**Contenido principal:**
- Preparación de imágenes (tamaños, formatos, peso)
- Configuración de títulos (title y titleHighlight)
- Configuración de descripciones
- Configuración de botones
- Archivo: hero-config.json
- Especificaciones técnicas detalladas

---

### 📄 06-componente-tecnologia.md
**¿Qué hace este archivo?**
- Explica cómo configurar la sección de Tecnología
- Detalla cómo mostrar categorías destacadas
- Muestra cómo configurar la promoción especial
- Incluye guía para preparar imágenes de categorías
- Explica la estructura del componente

**¿Cuándo leerlo?**
- Cuando quieras modificar la sección de Tecnología
- Para cambiar las categorías destacadas
- Cuando necesites actualizar la promoción especial
- Para entender cómo se muestran las categorías con imágenes grandes

**Contenido principal:**
- Configuración de título y subtítulo
- Categorías destacadas (máximo 2)
- Promoción especial
- Preparación de imágenes
- Archivo: technology-config.json
- Links y navegación

---

### 📄 07-preguntas-frecuentes.md
**¿Qué hace este archivo?**
- Explica cómo configurar la sección de Preguntas Frecuentes (FAQ)
- Muestra cómo agregar preguntas y respuestas
- Detalla cómo configurar el título, subtítulo y sección de contacto
- Incluye consejos para escribir buenas preguntas y respuestas
- Explica el funcionamiento del acordeón interactivo

**¿Cuándo leerlo?**
- Cuando necesites agregar una pregunta nueva
- Para modificar respuestas existentes
- Cuando quieras cambiar el título o subtítulo de la sección
- Para configurar el botón de contacto

**Contenido principal:**
- Configuración de título y subtítulo
- Agregar preguntas y respuestas
- Sección de contacto
- Consejos para escribir FAQs efectivas
- Archivo: faq-config.json
- Formato y estructura

---

### 📄 08-redes-sociales-whatsapp.md
**¿Qué hace este archivo?**
- Explica cómo configurar los enlaces de redes sociales
- Detalla cómo configurar WhatsApp (número y mensajes)
- Muestra cómo agregar nuevas redes sociales
- Incluye iconos pre-configurados para redes comunes
- Explica cómo funcionan los botones de WhatsApp en la tienda

**¿Cuándo leerlo?**
- Cuando necesites cambiar el número de WhatsApp
- Para agregar o modificar redes sociales
- Cuando quieras cambiar los mensajes de WhatsApp
- Para actualizar links de redes sociales

---

### 📄 09-archivos-javascript.md
**¿Qué hace este archivo?**
- Explica qué hace cada archivo JavaScript del proyecto
- Describe la función de cada módulo
- Muestra cómo trabajan juntos los archivos
- Indica qué archivos no debes modificar
- Incluye guía de solución de problemas

**¿Cuándo leerlo?**
- Cuando quieras entender cómo funciona el código
- Para saber qué hace cada archivo JS
- Cuando algo no funciona y necesitas diagnosticar
- Para entender la arquitectura del proyecto

---

### 📄 10-desarrollo-avanzado.md
**¿Qué hace este archivo?**
- Explica cómo arrancar Tailwind CSS
- Muestra cómo crear componentes nuevos
- Detalla cómo conectar componentes a páginas
- Enseña cómo crear páginas nuevas
- Incluye ejemplos completos paso a paso

**¿Cuándo leerlo?**
- Cuando quieras crear una página nueva
- Para crear componentes personalizados
- Cuando necesites trabajar con Tailwind CSS
- Para extender el proyecto con nuevas funcionalidades

**Contenido principal:**
- Configuración de WhatsApp (número y mensajes)
- Redes sociales (Facebook, Instagram, TikTok, etc.)
- Iconos SVG y colores
- Agregar nuevas redes sociales
- Archivo: social-config.json
- Formato de número de WhatsApp

---

## 🗂️ Archivos de Configuración del Proyecto

### Archivos JSON de Configuración

| Archivo | Ubicación | ¿Qué Configura? | Documentación |
|---------|-----------|-----------------|---------------|
| `products.json` | `src/data/` | Productos del catálogo | 02-informacion-productos.md |
| `categories-config.json` | `src/data/` | Categorías en página principal | 03-agregar-categorias.md |
| `hero-config.json` | `src/data/` | Banners del carrusel principal | 04-componentes-promociones.md, 05-hero-textos-imagenes.md |
| `promo-config.json` | `src/data/` | Sección promocional destacada | 04-componentes-promociones.md |
| `technology-config.json` | `src/data/` | Sección de Tecnología | 06-componente-tecnologia.md |
| `faq-config.json` | `src/data/` | Preguntas Frecuentes | 07-preguntas-frecuentes.md |
| `social-config.json` | `src/data/` | Redes sociales y WhatsApp | 08-redes-sociales-whatsapp.md |

---

## 🎯 Guía Rápida por Tarea

### Quiero Agregar un Producto Nuevo
1. Lee: **02-informacion-productos.md**
2. Edita: `src/data/products.json`
3. Guarda imagen en: `src/assets/productos/CATEGORIA/`

### Quiero Crear una Categoría Nueva
1. Lee: **03-agregar-categorias.md**
2. Opción 1: Agrega producto con la categoría (automático)
3. Opción 2: Edita `src/data/categories-config.json` (para página principal)

### Quiero Agregar un Banner Promocional
1. Lee: **04-componentes-promociones.md** o **05-hero-textos-imagenes.md**
2. Prepara imagen (1920x600 píxeles)
3. Edita: `src/data/hero-config.json`

### Quiero Cambiar el Número de WhatsApp
1. Lee: **08-redes-sociales-whatsapp.md**
2. Edita: `src/data/social-config.json`
3. Cambia el campo `phoneNumber`

### Quiero Agregar una Red Social
1. Lee: **08-redes-sociales-whatsapp.md**
2. Edita: `src/data/social-config.json`
3. Agrega nueva entrada en `socialMedia`

### Quiero Agregar una Pregunta Frecuente
1. Lee: **07-preguntas-frecuentes.md**
2. Edita: `src/data/faq-config.json`
3. Agrega nueva pregunta en `questions`

### Quiero Modificar la Sección de Tecnología
1. Lee: **06-componente-tecnologia.md**
2. Edita: `src/data/technology-config.json`
3. Modifica categorías o promoción

### Quiero Crear una Página Nueva
1. Lee: **10-desarrollo-avanzado.md**
2. Copia la estructura base de `index.html`
3. Personaliza el contenido
4. Agrega los scripts necesarios

### Quiero Crear un Componente Nuevo
1. Lee: **10-desarrollo-avanzado.md**
2. Crea el archivo HTML en `src/components/`
3. Agrega el contenedor en la página
4. Conecta en `app.js`

### Quiero Arrancar Tailwind CSS
1. Lee: **10-desarrollo-avanzado.md**
2. Ejecuta: `npm run dev` o el comando completo
3. Deja la terminal abierta mientras trabajas

---

## 📁 Estructura de Carpetas Importantes

### `src/data/` - Archivos de Configuración
Todos los archivos JSON de configuración están aquí:
- `products.json` - Productos
- `categories-config.json` - Categorías
- `hero-config.json` - Banners Hero
- `promo-config.json` - Promociones
- `technology-config.json` - Sección Tecnología
- `faq-config.json` - Preguntas Frecuentes
- `social-config.json` - Redes Sociales y WhatsApp

### `src/assets/images/` - Imágenes Generales
Imágenes para banners, promociones y secciones:
- Banners del Hero (1920x600 píxeles)
- Imágenes de promociones
- Imágenes de categorías destacadas

### `src/assets/productos/` - Imágenes de Productos
Organizadas por categorías en carpetas:
- `ADAPTADORES/` - Imágenes de adaptadores
- `CABLES/` - Imágenes de cables
- `MOUSE/` - Imágenes de mouse
- etc.

### `src/components/` - Componentes HTML
Plantillas reutilizables:
- `header.html` - Navegación
- `card.html` - Tarjeta de producto
- `product_detail.html` - Detalle de producto
- `cart_sidebar.html` - Carrito de compras
- etc.

---

## 🔄 Flujo de Trabajo Recomendado

### Para un Nuevo Usuario:

1. **Empieza aquí:** Lee **01-resumen-general.md**
   - Entiende la estructura del proyecto
   - Conoce los archivos principales

2. **Agrega productos:** Lee **02-informacion-productos.md**
   - Aprende a agregar productos
   - Organiza las imágenes

3. **Organiza categorías:** Lee **03-agregar-categorias.md**
   - Crea categorías necesarias
   - Configura categorías destacadas

4. **Personaliza promociones:** Lee **04-componentes-promociones.md**
   - Configura banners principales
   - Agrega secciones promocionales

5. **Configura contacto:** Lee **08-redes-sociales-whatsapp.md**
   - Configura WhatsApp
   - Agrega redes sociales

6. **Agrega FAQs:** Lee **07-preguntas-frecuentes.md**
   - Crea preguntas frecuentes
   - Ayuda a tus clientes

---

## ✅ Checklist de Configuración Inicial

Usa esta lista para asegurarte de que todo esté configurado:

### Productos
- [ ] Al menos 5-10 productos agregados en `products.json`
- [ ] Imágenes de productos guardadas en carpetas correctas
- [ ] Todas las categorías tienen productos

### Categorías
- [ ] Categorías creadas (automáticamente o manualmente)
- [ ] Carpetas de imágenes creadas para cada categoría
- [ ] Categorías destacadas configuradas en `categories-config.json`

### Promociones
- [ ] Banners del Hero configurados en `hero-config.json`
- [ ] Imágenes de banners preparadas (1920x600 píxeles)
- [ ] Sección promocional configurada en `promo-config.json`

### Tecnología
- [ ] Sección de Tecnología configurada en `technology-config.json`
- [ ] Categorías destacadas seleccionadas
- [ ] Promoción especial configurada

### FAQ
- [ ] Al menos 5-10 preguntas frecuentes agregadas
- [ ] Título y subtítulo configurados
- [ ] Botón de contacto configurado

### Redes Sociales y WhatsApp
- [ ] Número de WhatsApp configurado correctamente
- [ ] Mensajes de WhatsApp personalizados
- [ ] Al menos 2-3 redes sociales agregadas
- [ ] Links de redes sociales verificados

---

## 🆘 ¿Necesitas Ayuda?

### Si algo no funciona:

1. **Revisa la documentación específica:**
   - Cada archivo tiene una sección de "Errores Comunes"
   - Incluye soluciones paso a paso

2. **Verifica el formato JSON:**
   - Usa un validador JSON online
   - Revisa comas, llaves y corchetes

3. **Revisa la consola del navegador:**
   - Presiona F12
   - Busca errores en rojo

4. **Verifica las rutas:**
   - Las rutas de imágenes deben ser correctas
   - Los links deben funcionar

### Si no encuentras lo que buscas:

- Revisa el **01-resumen-general.md** para entender la estructura
- Busca en el índice de este archivo
- Cada documento tiene una sección "¿Cuándo leerlo?"

---

## 📊 Resumen de Archivos de Documentación

| # | Archivo | Páginas Aprox. | Complejidad | Uso Frecuente |
|---|---------|----------------|-------------|---------------|
| 00 | Índice (este archivo) | - | Baja | Referencia |
| 01 | Resumen General | ~270 líneas | Media | Una vez |
| 02 | Información Productos | ~400 líneas | Media | Muy frecuente |
| 03 | Agregar Categorías | ~720 líneas | Media | Frecuente |
| 04 | Componentes Promociones | ~788 líneas | Alta | Frecuente |
| 05 | Hero Textos e Imágenes | ~744 líneas | Alta | Frecuente |
| 06 | Componente Tecnología | ~692 líneas | Media | Ocasional |
| 07 | Preguntas Frecuentes | ~763 líneas | Baja | Ocasional |
| 08 | Redes Sociales y WhatsApp | ~634 líneas | Baja | Ocasional |
| 09 | Archivos JavaScript | ~513 líneas | Media | Referencia |
| 10 | Desarrollo Avanzado | ~800+ líneas | Alta | Cuando extiendes el proyecto |

---

## 🎓 Orden de Lectura Recomendado

### Para Principiantes:
1. **00-indice-documentacion.md** (este archivo) - Entiende qué hay disponible
2. **01-resumen-general.md** - Conoce el proyecto completo
3. **02-informacion-productos.md** - Aprende a agregar productos
4. **03-agregar-categorias.md** - Organiza tus productos
5. **08-redes-sociales-whatsapp.md** - Configura contacto

### Para Usuarios Avanzados:
- Lee según necesidad específica
- Usa este índice para encontrar rápidamente lo que buscas
- Cada documento es independiente y completo

---

## 📝 Notas Finales

- **Todos los archivos están en formato Markdown (.md)**
- **Puedes leerlos con cualquier editor de texto**
- **Cada archivo es autocontenido** - no necesitas leerlos en orden
- **Los ejemplos son reales** y funcionan directamente
- **Todas las rutas son relativas** al proyecto

---

## 🔄 Actualizaciones

**Última Actualización:** 2025

Si se agregan nuevos componentes o funcionalidades, esta documentación será actualizada.

---

**¡Listo para empezar!** 🚀

Elige el documento que necesites según tu tarea y sigue las instrucciones paso a paso.

