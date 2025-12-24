# 🚀 Desarrollo Avanzado - Crear Componentes y Páginas Nuevas

## 🎯 Introducción

Esta guía te enseñará cómo extender el proyecto creando nuevos componentes, páginas y funcionalidades. Aprenderás a trabajar con Tailwind CSS, crear componentes reutilizables y agregar nuevas páginas al sitio.

---

## 🎨 Parte 1: Configurar y Arrancar Tailwind CSS

### ¿Qué es Tailwind CSS?

Tailwind CSS es un framework que te permite diseñar rápidamente usando clases predefinidas. En lugar de escribir CSS desde cero, usas clases como `bg-blue-500`, `text-center`, `p-4`, etc.

### Comando para Arrancar Tailwind

**Comando correcto:**
```bash
npx @tailwindcss/cli -i ./src/input.css -o ./dist/output.css --watch
```

**O usando npm script:**
```bash
npm run dev
```

### Explicación del Comando

- **`npx @tailwindcss/cli`** - Ejecuta Tailwind CSS
- **`-i ./src/input.css`** - Archivo de entrada (donde escribes tus estilos)
- **`-o ./dist/output.css`** - Archivo de salida (CSS compilado que usa el sitio)
- **`--watch`** - Modo observador (recompila automáticamente cuando cambias algo)

### Paso a Paso para Arrancar Tailwind

#### Paso 1: Abrir Terminal

1. Abre la terminal en la carpeta del proyecto
2. En Windows: Click derecho en la carpeta → "Abrir en Terminal" o "Abrir PowerShell aquí"

#### Paso 2: Ejecutar el Comando

Escribe uno de estos comandos:

**Opción 1 - Comando directo:**
```bash
npx @tailwindcss/cli -i ./src/input.css -o ./dist/output.css --watch
```

**Opción 2 - Usando npm:**
```bash
npm run dev
```

#### Paso 3: Verificar que Funciona

Deberías ver algo como:
```
Rebuilding...
Done in 123ms
```

**Importante:** Deja la terminal abierta mientras trabajas. El `--watch` hace que Tailwind recompile automáticamente cuando guardas cambios.

#### Paso 4: Detener Tailwind

Cuando termines de trabajar:
- Presiona `Ctrl + C` en la terminal
- Esto detiene el proceso

### ¿Cuándo Usar Tailwind?

**Usa el comando `--watch` cuando:**
- Estás desarrollando o haciendo cambios
- Quieres ver cambios en tiempo real
- Estás creando nuevos componentes o páginas

**No necesitas Tailwind cuando:**
- Solo estás editando archivos JSON de configuración
- Solo estás agregando productos o categorías
- Estás usando el sitio normalmente

---

## 🧩 Parte 2: Crear un Componente Nuevo

### ¿Qué es un Componente?

Un componente es un pedazo de HTML que se puede reutilizar en múltiples páginas. Por ejemplo, el header es un componente que aparece en todas las páginas.

### Estructura de un Componente

Un componente es simplemente un archivo HTML que contiene código HTML. No necesita estructura completa (sin `<html>`, `<head>`, etc.), solo el contenido.

### Paso a Paso: Crear un Componente Nuevo

#### Ejemplo: Crear un Componente de "Testimonios"

#### Paso 1: Crear el Archivo HTML

1. Ve a la carpeta: `src/components/`
2. Crea un nuevo archivo: `testimonios.html`
3. Abre el archivo con un editor de texto

#### Paso 2: Escribir el HTML del Componente

```html
<section class="py-16 bg-gray-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-heading font-body text-gray-900 mb-12 text-center">
            Lo que dicen nuestros clientes
        </h2>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <p class="text-body text-gray-600 mb-4 font-body">
                    "Excelente servicio y productos de calidad. Muy recomendado."
                </p>
                <p class="text-sm font-bold text-gray-900 font-body">
                    - Juan Pérez
                </p>
            </div>
            
            <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <p class="text-body text-gray-600 mb-4 font-body">
                    "Entrega rápida y productos originales. Volveré a comprar."
                </p>
                <p class="text-sm font-bold text-gray-900 font-body">
                    - María García
                </p>
            </div>
            
            <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <p class="text-body text-gray-600 mb-4 font-body">
                    "Atención al cliente excepcional. Muy satisfecho con mi compra."
                </p>
                <p class="text-sm font-bold text-gray-900 font-body">
                    - Carlos López
                </p>
            </div>
        </div>
    </div>
</section>
```

#### Paso 3: Guardar el Archivo

Guarda el archivo como: `src/components/testimonios.html`

---

## 🔗 Parte 3: Conectar el Componente a una Página

### ¿Cómo Funciona?

Los componentes se cargan usando `ComponentLoader` que busca un elemento con un ID específico y carga el HTML del componente ahí.

### Paso a Paso: Conectar el Componente

#### Paso 1: Agregar el Contenedor en el HTML

En la página donde quieres mostrar el componente (por ejemplo, `index.html`), agrega un contenedor:

```html
<section id="testimonios-root"></section>
```

**Importante:** El ID debe terminar en `-root` para seguir la convención del proyecto.

#### Paso 2: Agregar el Componente en app.js

Abre `src/js/app.js` y busca la sección donde se cargan los componentes:

```javascript
const components = [];
if (document.getElementById('navbar-root')) {
    components.push({ id: 'navbar-root', path: './src/components/header.html' });
}
// ... otros componentes
```

Agrega tu nuevo componente:

```javascript
if (document.getElementById('testimonios-root')) {
    components.push({ id: 'testimonios-root', path: './src/components/testimonios.html' });
}
```

#### Paso 3: Verificar

1. Guarda `app.js`
2. Recarga la página
3. Tu componente debería aparecer

---

## 📄 Parte 4: Crear una Página Nueva

### Estructura de una Página

Una página HTML necesita:
- Estructura básica HTML (`<!DOCTYPE html>`, `<html>`, `<head>`, `<body>`)
- Enlaces a CSS y JavaScript
- Contenedores para componentes
- Footer (opcional)

### Paso a Paso: Crear una Página Nueva

#### Ejemplo: Crear una Página "Sobre Nosotros"

#### Paso 1: Crear el Archivo HTML

1. En la raíz del proyecto, crea: `sobre-nosotros.html`
2. Abre el archivo con un editor de texto

#### Paso 2: Copiar la Estructura Base

Copia esta estructura base (basada en `index.html`):

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sobre Nosotros - Computron</title>
    <link rel="icon" href="./src/assets/favicon.ico">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=Montserrat:wght@700;800&display=swap"
        rel="stylesheet">
    <link rel="stylesheet" href="./dist/output.css">
</head>

<body>
    <!-- Header (se carga automáticamente) -->
    <div id="navbar-root"></div>

    <!-- Contenido Principal -->
    <main>
        <!-- Tu contenido aquí -->
        <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <h1 class="text-heading font-body text-gray-900 mb-8">
                Sobre Nosotros
            </h1>
            <p class="text-body text-gray-600 font-body">
                Tu contenido aquí...
            </p>
        </section>
    </main>

    <!-- Footer -->
    <footer class="bg-[#111111] text-gray-300 py-12 md:py-16 pb-16 md:pb-20 font-body border-t border-gray-800">
        <div class="max-w-7xl mx-auto px-6 sm:px-6 lg:px-8">
            <!-- Contenido del footer -->
        </div>
    </footer>

    <!-- Botón de WhatsApp -->
    <div id="whatsapp-root"></div>

    <!-- Scripts (IMPORTANTE: En este orden) -->
    <script src="./src/js/components.js"></script>
    <script src="./src/js/whatsapp-config.js"></script>
    <script src="./src/js/social-loader.js"></script>
    <script src="./src/js/toast.js"></script>
    <script src="./src/js/header.js"></script>
    <script src="./src/js/cart.js"></script>
    <script src="./src/js/app.js"></script>
</body>

</html>
```

#### Paso 3: Personalizar el Contenido

Reemplaza la sección `<main>` con tu contenido:

```html
<main>
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 class="text-heading font-body text-gray-900 mb-8">
            Sobre Nosotros
        </h1>
        
        <div class="prose max-w-none font-body">
            <p class="text-body text-gray-600 mb-6">
                Somos una empresa especializada en tecnología...
            </p>
            
            <h2 class="text-subheading font-body text-gray-900 mb-4">
                Nuestra Misión
            </h2>
            <p class="text-body text-gray-600 mb-8">
                Proporcionar los mejores productos tecnológicos...
            </p>
        </div>
    </section>
</main>
```

#### Paso 4: Agregar al Menú (Opcional)

Si quieres que aparezca en el menú, edita `src/components/header.html` y agrega un enlace:

```html
<a href="sobre-nosotros.html"
    class="text-gray-700 font-body text-sm font-medium hover:text-[#351A81] transition-colors">
    Sobre Nosotros
</a>
```

#### Paso 5: Guardar y Verificar

1. Guarda el archivo `sobre-nosotros.html`
2. Abre el archivo en el navegador
3. Verifica que todo se vea correctamente

---

## 🎨 Parte 5: Usar Tailwind CSS en Componentes y Páginas

### Clases de Tailwind Más Usadas

#### Colores de Fondo
```html
<div class="bg-white">        <!-- Fondo blanco -->
<div class="bg-gray-50">      <!-- Fondo gris claro -->
<div class="bg-[#351A81]">    <!-- Color personalizado -->
```

#### Espaciado
```html
<div class="p-4">             <!-- Padding 1rem -->
<div class="m-4">              <!-- Margin 1rem -->
<div class="px-6 py-8">       <!-- Padding horizontal y vertical -->
```

#### Texto
```html
<h1 class="text-2xl font-bold">     <!-- Título grande y negrita -->
<p class="text-gray-600">            <!-- Texto gris -->
<p class="text-center">               <!-- Texto centrado -->
```

#### Flexbox y Grid
```html
<div class="flex items-center">      <!-- Flex horizontal -->
<div class="grid grid-cols-3 gap-4">  <!-- Grid de 3 columnas -->
```

#### Bordes y Sombras
```html
<div class="border border-gray-200 rounded-xl shadow-sm">
```

### Ejemplo Completo con Tailwind

```html
<section class="py-16 bg-gray-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-3xl font-bold text-gray-900 mb-8 text-center">
            Título de la Sección
        </h2>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div class="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                <h3 class="text-xl font-bold text-gray-900 mb-4">
                    Subtítulo
                </h3>
                <p class="text-gray-600">
                    Contenido del card...
                </p>
            </div>
        </div>
    </div>
</section>
```

---

## 🔧 Parte 6: Crear un Loader Personalizado

### ¿Qué es un Loader?

Un loader es un archivo JavaScript que carga contenido desde un archivo JSON y lo muestra en la página. Por ejemplo, `hero-loader.js` carga los banners desde `hero-config.json`.

### Paso a Paso: Crear un Loader

#### Ejemplo: Crear un Loader para Testimonios

#### Paso 1: Crear el Archivo JSON de Configuración

1. Crea: `src/data/testimonios-config.json`
2. Estructura:

```json
{
  "title": "Lo que dicen nuestros clientes",
  "testimonios": [
    {
      "text": "Excelente servicio y productos de calidad. Muy recomendado.",
      "author": "Juan Pérez",
      "rating": 5
    },
    {
      "text": "Entrega rápida y productos originales. Volveré a comprar.",
      "author": "María García",
      "rating": 5
    },
    {
      "text": "Atención al cliente excepcional. Muy satisfecho con mi compra.",
      "author": "Carlos López",
      "rating": 5
    }
  ]
}
```

#### Paso 2: Crear el Loader JavaScript

1. Crea: `src/js/testimonios-loader.js`
2. Código:

```javascript
async function loadTestimonios() {
    try {
        const response = await fetch('./src/data/testimonios-config.json');
        const config = await response.json();
        
        const section = document.getElementById('testimonios-root');
        if (!section) return;
        
        const testimoniosHTML = config.testimonios.map(testimonio => `
            <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <p class="text-body text-gray-600 mb-4 font-body">
                    "${testimonio.text}"
                </p>
                <p class="text-sm font-bold text-gray-900 font-body">
                    - ${testimonio.author}
                </p>
            </div>
        `).join('');
        
        section.innerHTML = `
            <section class="py-16 bg-gray-50">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 class="text-heading font-body text-gray-900 mb-12 text-center">
                        ${config.title}
                    </h2>
                    
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                        ${testimoniosHTML}
                    </div>
                </div>
            </section>
        `;
    } catch (error) {
        console.error('Error cargando testimonios:', error);
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadTestimonios);
} else {
    loadTestimonios();
}
```

#### Paso 3: Agregar el Script en el HTML

En la página donde quieres mostrar los testimonios, agrega antes de `app.js`:

```html
<script src="./src/js/testimonios-loader.js"></script>
<script src="./src/js/app.js"></script>
```

#### Paso 4: Agregar el Contenedor

En el HTML de la página:

```html
<section id="testimonios-root"></section>
```

---

## 📋 Parte 7: Orden de Scripts en las Páginas

### ¿Por Qué es Importante el Orden?

Los scripts deben cargarse en un orden específico porque algunos dependen de otros.

### Orden Correcto de Scripts

```html
<!-- 1. Componentes (carga componentes HTML) -->
<script src="./src/js/components.js"></script>

<!-- 2. Loaders de configuración (carga datos desde JSON) -->
<script src="./src/js/hero-loader.js"></script>
<script src="./src/js/categories-loader.js"></script>
<script src="./src/js/technology-loader.js"></script>
<script src="./src/js/promo-loader.js"></script>
<script src="./src/js/faq-loader.js"></script>
<script src="./src/js/testimonios-loader.js"></script> <!-- Tu loader nuevo -->

<!-- 3. Configuraciones -->
<script src="./src/js/whatsapp-config.js"></script>
<script src="./src/js/social-loader.js"></script>

<!-- 4. Utilidades -->
<script src="./src/js/toast.js"></script>
<script src="./src/js/search-preview.js"></script>

<!-- 5. Funcionalidad -->
<script src="./src/js/header.js"></script>
<script src="./src/js/cart.js"></script>
<script src="./src/js/hero-carousel.js"></script>
<script src="./src/js/categories.js"></script>

<!-- 6. UI y Filtros -->
<script src="./src/js/ui.js"></script>
<script src="./src/js/filters.js"></script>

<!-- 7. App principal (SIEMPRE AL FINAL) -->
<script src="./src/js/app.js"></script>
```

### Regla de Oro

**`app.js` siempre debe ir al final** porque coordina todos los demás módulos.

---

## 🎯 Parte 8: Ejemplo Completo - Página de Contacto

Vamos a crear una página de contacto completa desde cero:

### Paso 1: Crear el Archivo HTML

Crea `contacto.html`:

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Contacto - Computron</title>
    <link rel="icon" href="./src/assets/favicon.ico">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=Montserrat:wght@700;800&display=swap"
        rel="stylesheet">
    <link rel="stylesheet" href="./dist/output.css">
</head>

<body class="bg-slate-50">
    <!-- Header -->
    <div id="navbar-root"></div>

    <!-- Contenido Principal -->
    <main class="py-16">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 class="text-heading font-body text-gray-900 mb-4 text-center">
                Contáctanos
            </h1>
            <p class="text-body text-gray-600 mb-12 text-center font-body">
                Estamos aquí para ayudarte. Envíanos un mensaje y te responderemos pronto.
            </p>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <!-- Información de Contacto -->
                <div class="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                    <h2 class="text-subheading font-body text-gray-900 mb-6">
                        Información de Contacto
                    </h2>
                    
                    <div class="space-y-4">
                        <div class="flex items-start gap-4">
                            <div class="bg-[#351A81] p-3 rounded-lg">
                                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                            </div>
                            <div>
                                <p class="font-bold text-gray-900 font-body">Teléfono</p>
                                <p class="text-gray-600 font-body">+51 966 963 210</p>
                            </div>
                        </div>

                        <div class="flex items-start gap-4">
                            <div class="bg-[#351A81] p-3 rounded-lg">
                                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <div>
                                <p class="font-bold text-gray-900 font-body">Email</p>
                                <p class="text-gray-600 font-body">contacto@computron.com</p>
                            </div>
                        </div>

                        <div class="flex items-start gap-4">
                            <div class="bg-[#351A81] p-3 rounded-lg">
                                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                            <div>
                                <p class="font-bold text-gray-900 font-body">Dirección</p>
                                <p class="text-gray-600 font-body">Lima, Perú</p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Formulario de Contacto -->
                <div class="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                    <h2 class="text-subheading font-body text-gray-900 mb-6">
                        Envíanos un Mensaje
                    </h2>
                    
                    <form class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2 font-body">
                                Nombre
                            </label>
                            <input type="text" 
                                   class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#351A81] focus:border-transparent outline-none font-body">
                        </div>

                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2 font-body">
                                Email
                            </label>
                            <input type="email" 
                                   class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#351A81] focus:border-transparent outline-none font-body">
                        </div>

                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2 font-body">
                                Mensaje
                            </label>
                            <textarea rows="4" 
                                      class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#351A81] focus:border-transparent outline-none font-body"></textarea>
                        </div>

                        <button type="submit" 
                                class="w-full bg-[#351A81] hover:bg-[#4a24b3] text-white py-3 rounded-lg font-bold transition-colors font-body">
                            Enviar Mensaje
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </main>

    <!-- Footer -->
    <footer class="bg-[#111111] text-gray-300 py-12 md:py-16 pb-16 md:pb-20 font-body border-t border-gray-800">
        <div class="max-w-7xl mx-auto px-6 sm:px-6 lg:px-8">
            <div class="text-center">
                <p class="text-small text-gray-500 font-body">
                    &copy; 2025 Computron. Todos los derechos reservados.
                </p>
            </div>
        </div>
    </footer>

    <!-- WhatsApp -->
    <div id="whatsapp-root"></div>

    <!-- Scripts -->
    <script src="./src/js/components.js"></script>
    <script src="./src/js/whatsapp-config.js"></script>
    <script src="./src/js/social-loader.js"></script>
    <script src="./src/js/toast.js"></script>
    <script src="./src/js/header.js"></script>
    <script src="./src/js/cart.js"></script>
    <script src="./src/js/app.js"></script>
</body>

</html>
```

### Paso 2: Agregar al Menú

Edita `src/components/header.html` y agrega:

```html
<a href="contacto.html"
    class="text-gray-700 font-body text-sm font-medium hover:text-[#351A81] transition-colors">
    Contacto
</a>
```

---

## ⚠️ Errores Comunes y Soluciones

### Error 1: Tailwind No Compila

**Problema:** Los estilos no se aplican o no cambian.

**Soluciones:**
1. Verifica que Tailwind esté corriendo (`npm run dev`)
2. Verifica que el archivo de salida sea `./dist/output.css`
3. Verifica que el HTML tenga el link correcto: `<link rel="stylesheet" href="./dist/output.css">`
4. Limpia la caché del navegador (Ctrl + F5)

### Error 2: Componente No Aparece

**Problema:** El componente no se muestra en la página.

**Soluciones:**
1. Verifica que el ID del contenedor coincida exactamente
2. Verifica que el componente esté agregado en `app.js`
3. Verifica que la ruta del archivo sea correcta
4. Abre la consola del navegador (F12) y busca errores

### Error 3: Scripts No Funcionan

**Problema:** Algo no funciona en la página nueva.

**Soluciones:**
1. Verifica que todos los scripts estén incluidos
2. Verifica el orden de los scripts (app.js al final)
3. Verifica que las rutas de los scripts sean correctas
4. Revisa la consola del navegador para errores

### Error 4: Estilos No Se Aplican

**Problema:** Los estilos de Tailwind no funcionan.

**Soluciones:**
1. Asegúrate de que Tailwind esté corriendo
2. Verifica que uses clases de Tailwind válidas
3. Verifica que el archivo `output.css` se esté generando
4. Recarga la página (Ctrl + F5)

---

## ✅ Checklist para Crear una Página Nueva

Antes de terminar, verifica:

- [ ] El archivo HTML tiene la estructura básica correcta
- [ ] El título de la página está configurado
- [ ] El link a `output.css` está incluido
- [ ] El contenedor `navbar-root` está incluido
- [ ] El contenedor `whatsapp-root` está incluido (si quieres WhatsApp)
- [ ] Todos los scripts están incluidos en el orden correcto
- [ ] `app.js` está al final de todos los scripts
- [ ] El contenido está dentro de `<main>`
- [ ] El footer está incluido (opcional)
- [ ] La página se ve bien en el navegador

---

## 📚 Resumen Final

### Para Arrancar Tailwind:
```bash
npm run dev
```
o
```bash
npx @tailwindcss/cli -i ./src/input.css -o ./dist/output.css --watch
```

### Para Crear un Componente:
1. Crea `src/components/mi-componente.html`
2. Escribe el HTML del componente
3. Agrega contenedor en la página: `<div id="mi-componente-root"></div>`
4. Agrega en `app.js`: `components.push({ id: 'mi-componente-root', path: './src/components/mi-componente.html' })`

### Para Crear una Página:
1. Crea `mi-pagina.html` en la raíz
2. Copia la estructura base de `index.html`
3. Personaliza el contenido
4. Incluye todos los scripts necesarios
5. Agrega al menú si es necesario

### Orden de Scripts:
1. components.js
2. Loaders
3. Configuraciones
4. Utilidades
5. Funcionalidad
6. **app.js (SIEMPRE AL FINAL)**

---

## 👨‍💻 Créditos

**Desarrollador y Autor:** Luis Cueva

Este proyecto fue desarrollado por Luis Cueva. La documentación fue creada para facilitar el uso, mantenimiento y extensión del sistema.

---

**Última Actualización:** 2025

