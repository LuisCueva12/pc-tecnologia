# 🎯 Cómo Llenar los Componentes de Promociones

## 🎯 Introducción

Las promociones son banners y secciones especiales que aparecen en la página principal para destacar ofertas, productos especiales o mensajes importantes. Esta guía te enseñará cómo configurarlas paso a paso.

---

## 📋 Tipos de Promociones

Hay dos tipos de promociones en el proyecto:

1. **Hero Banners (Carrusel Principal)** - Los banners grandes que se muestran al inicio de la página
2. **Sección Promocional** - Una sección destacada con información de productos especiales

---

## 🖼️ Tipo 1: Hero Banners (Carrusel Principal)

### ¿Qué es Esto?

Son los banners grandes que aparecen en la parte superior de la página principal. Se muestran en un carrusel que cambia automáticamente cada 5 segundos.

### Archivo a Editar

```
src/data/hero-config.json
```

### Estructura del Archivo

El archivo se ve así:

```json
{
  "slides": [
    {
      "image": "./src/assets/images/banner.jpg",
      "title": "Tecnología que",
      "titleHighlight": "transforma",
      "description": "Descubre la mejor selección de equipos y accesorios.",
      "buttons": [
        {
          "text": "Ver Catálogo",
          "href": "tienda.html",
          "primary": true
        }
      ]
    }
  ]
}
```

### Explicación de Cada Campo

#### Para Cada Slide (Banner):

- **`"image"`** - La ruta de la imagen del banner
  - Debe ser una imagen grande (recomendado: 1920x600 píxeles)
  - Formato: JPG o PNG
  - Ejemplo: `"./src/assets/images/banner.jpg"`

- **`"title"`** - La primera parte del título
  - Texto que aparece antes de la parte destacada
  - Ejemplo: `"Tecnología que"`

- **`"titleHighlight"`** - La parte destacada del título (aparece en color diferente)
  - Texto que se resalta visualmente
  - Ejemplo: `"transforma"`

- **`"description"`** - El texto descriptivo que aparece debajo del título
  - Descripción breve del mensaje o promoción
  - Ejemplo: `"Descubre la mejor selección de equipos y accesorios."`

- **`"buttons"`** - Lista de botones que aparecen en el banner
  - Puedes tener uno o más botones
  - Cada botón tiene:
    - **`"text"`** - El texto que aparece en el botón
    - **`"href"`** - El link al que lleva el botón
    - **`"primary"`** - Si es `true`, el botón será morado (principal). Si es `false`, será transparente (secundario)

### Paso a Paso para Agregar un Banner

#### Paso 1: Preparar la Imagen

1. Elige o crea una imagen para el banner
2. Tamaño recomendado: 1920 píxeles de ancho x 600 píxeles de alto
3. Guárdala en la carpeta: `src/assets/images/`
4. Anota el nombre exacto del archivo

**Ejemplo:** Si guardas la imagen como `banner-nuevo.jpg`:
```
src/assets/images/banner-nuevo.jpg
```

#### Paso 2: Abrir el Archivo

1. Ve a la carpeta del proyecto
2. Abre el archivo: `src/data/hero-config.json`
3. Ábrelo con un editor de texto

#### Paso 3: Ver la Estructura Actual

Verás algo como esto:

```json
{
  "slides": [
    {
      "image": "./src/assets/images/banner.jpg",
      "title": "Tecnología que",
      "titleHighlight": "transforma",
      "description": "Descubre la mejor selección de equipos y accesorios.",
      "buttons": [
        {
          "text": "Ver Catálogo",
          "href": "tienda.html",
          "primary": true
        }
      ]
    }
  ]
}
```

#### Paso 4: Agregar un Nuevo Banner

1. Busca la lista `"slides"` (está dentro de corchetes `[ ]`)
2. Después del último banner, agrega una coma `,`
3. Presiona Enter para una nueva línea
4. Copia y pega este formato:

```json
{
  "image": "./src/assets/images/NOMBRE_IMAGEN.jpg",
  "title": "Primera parte del título",
  "titleHighlight": "Parte destacada",
  "description": "Descripción de la promoción o mensaje.",
  "buttons": [
    {
      "text": "Texto del Botón",
      "href": "tienda.html",
      "primary": true
    }
  ]
}
```

5. Reemplaza cada campo con tu información

#### Paso 5: Ejemplo Completo

Si quieres agregar un banner de "Ofertas de Verano":

**Paso 5.1:** Reemplaza la ruta de la imagen
```json
"image": "./src/assets/images/ofertas-verano.jpg",
```

**Paso 5.2:** Escribe el título
```json
"title": "Ofertas de",
"titleHighlight": "Verano",
```

**Paso 5.3:** Escribe la descripción
```json
"description": "Aprovecha descuentos increíbles en todos nuestros productos seleccionados.",
```

**Paso 5.4:** Configura los botones
```json
"buttons": [
  {
    "text": "Ver Ofertas",
    "href": "tienda.html?ofertas=true",
    "primary": true
  },
  {
    "text": "Explorar",
    "href": "tienda.html",
    "primary": false
  }
]
```

**Resultado final del banner:**
```json
{
  "image": "./src/assets/images/ofertas-verano.jpg",
  "title": "Ofertas de",
  "titleHighlight": "Verano",
  "description": "Aprovecha descuentos increíbles en todos nuestros productos seleccionados.",
  "buttons": [
    {
      "text": "Ver Ofertas",
      "href": "tienda.html?ofertas=true",
      "primary": true
    },
    {
      "text": "Explorar",
      "href": "tienda.html",
      "primary": false
    }
  ]
}
```

#### Paso 6: Cómo Queda el Archivo Completo

Después de agregar tu banner, el archivo debería verse así:

```json
{
  "slides": [
    {
      "image": "./src/assets/images/banner.jpg",
      "title": "Tecnología que",
      "titleHighlight": "transforma",
      "description": "Descubre la mejor selección de equipos y accesorios.",
      "buttons": [
        {
          "text": "Ver Catálogo",
          "href": "tienda.html",
          "primary": true
        }
      ]
    },
    {
      "image": "./src/assets/images/ofertas-verano.jpg",
      "title": "Ofertas de",
      "titleHighlight": "Verano",
      "description": "Aprovecha descuentos increíbles en todos nuestros productos seleccionados.",
      "buttons": [
        {
          "text": "Ver Ofertas",
          "href": "tienda.html?ofertas=true",
          "primary": true
        },
        {
          "text": "Explorar",
          "href": "tienda.html",
          "primary": false
        }
      ]
    }
  ]
}
```

**Observa:**
- Hay una coma `,` después de cada banner excepto el último
- Cada banner está entre llaves `{ }`
- Todos los banners están dentro de corchetes `[ ]`

#### Paso 7: Guardar y Verificar

1. Guarda el archivo `hero-config.json`
2. Cierra el editor
3. Abre tu navegador
4. Ve a la página principal (index.html)
5. Recarga la página (F5 o Ctrl+R)
6. Tu nuevo banner debería aparecer en el carrusel

---

## ⭐ Tipo 2: Sección Promocional

### ¿Qué es Esto?

Es una sección destacada que aparece después del carrusel principal. Muestra información especial sobre productos, ofertas o mensajes importantes con un diseño moderno y atractivo.

### Archivo a Editar

```
src/data/promo-config.json
```

### Estructura del Archivo

El archivo se ve así:

```json
{
  "badge": {
    "text": "Spotlight del Mes",
    "icon": true
  },
  "title": {
    "main": "Potencia Extrema para",
    "highlight": "Creadores & Gamers"
  },
  "description": "Descubre nuestra selección premium de componentes.",
  "buttons": [
    {
      "text": "Ver Colección",
      "href": "tienda.html",
      "primary": true
    }
  ],
  "product": {
    "image": "./src/assets/images/producto-promo.jpg",
    "alt": "Producto destacado",
    "badge": "NUEVO INGRESO",
    "category": "Bundle Exclusivo",
    "name": "Pro Creator Kit"
  }
}
```

### Explicación de Cada Campo

#### Badge (Etiqueta Superior):

- **`"text"`** - El texto de la etiqueta
  - Ejemplo: `"Spotlight del Mes"`, `"Oferta Especial"`, `"Nuevo"`

- **`"icon"`** - Si es `true`, aparece un punto animado al lado del texto
  - Si es `false`, solo aparece el texto

#### Title (Título):

- **`"main"`** - La primera parte del título
  - Ejemplo: `"Potencia Extrema para"`

- **`"highlight"`** - La parte destacada (aparece con gradiente de color)
  - Ejemplo: `"Creadores & Gamers"`

#### Description (Descripción):

- **`"description"`** - El texto descriptivo de la promoción
  - Ejemplo: `"Descubre nuestra selección premium de componentes diseñados para romper límites."`

#### Buttons (Botones):

- Lista de botones (igual que en los banners)
- Cada botón tiene:
  - **`"text"`** - Texto del botón
  - **`"href"`** - Link del botón
  - **`"primary"`** - `true` para botón morado, `false` para transparente

#### Product (Producto Destacado):

- **`"image"`** - Ruta de la imagen del producto
  - Ejemplo: `"./src/assets/images/producto-promo.jpg"`

- **`"alt"`** - Texto alternativo de la imagen (para accesibilidad)
  - Ejemplo: `"Gaming Setup"`

- **`"badge"`** - Etiqueta que aparece sobre la imagen del producto
  - Ejemplo: `"NUEVO INGRESO"`, `"OFERTA"`, `"EXCLUSIVO"`

- **`"category"`** - Categoría del producto
  - Ejemplo: `"Bundle Exclusivo"`, `"Gaming"`

- **`"name"`** - Nombre del producto
  - Ejemplo: `"Pro Creator Kit"`

### Paso a Paso para Configurar la Sección Promocional

#### Paso 1: Preparar las Imágenes

1. Elige una imagen para el producto destacado
2. Tamaño recomendado: 800x600 píxeles
3. Guárdala en: `src/assets/images/`
4. Anota el nombre del archivo

#### Paso 2: Abrir el Archivo

1. Ve a la carpeta del proyecto
2. Abre el archivo: `src/data/promo-config.json`
3. Ábrelo con un editor de texto

#### Paso 3: Configurar el Badge

Reemplaza el texto y decide si quieres el icono:

```json
"badge": {
  "text": "Oferta Especial",
  "icon": true
}
```

- Si `"icon": true` → Aparece un punto animado
- Si `"icon": false` → Solo aparece el texto

#### Paso 4: Configurar el Título

Reemplaza las dos partes del título:

```json
"title": {
  "main": "Tu mensaje principal",
  "highlight": "Parte destacada"
}
```

**Ejemplo:**
```json
"title": {
  "main": "Tecnología de",
  "highlight": "Última Generación"
}
```

#### Paso 5: Configurar la Descripción

Escribe el texto descriptivo:

```json
"description": "Tu descripción aquí. Explica qué es la promoción o qué ofrece."
```

**Ejemplo:**
```json
"description": "Aprovecha nuestros mejores precios en equipos de última generación. Calidad garantizada."
```

#### Paso 6: Configurar los Botones

Agrega o modifica los botones:

```json
"buttons": [
  {
    "text": "Ver Ofertas",
    "href": "tienda.html?ofertas=true",
    "primary": true
  },
  {
    "text": "Saber Más",
    "href": "#",
    "primary": false
  }
]
```

#### Paso 7: Configurar el Producto Destacado

Reemplaza toda la información del producto:

```json
"product": {
  "image": "./src/assets/images/mi-producto.jpg",
  "alt": "Descripción de la imagen",
  "badge": "NUEVO",
  "category": "Categoría del Producto",
  "name": "Nombre del Producto"
}
```

**Ejemplo completo:**
```json
"product": {
  "image": "./src/assets/images/gaming-setup.jpg",
  "alt": "Setup Gaming Completo",
  "badge": "OFERTA ESPECIAL",
  "category": "Gaming Bundle",
  "name": "Ultimate Gaming Kit"
}
```

#### Paso 8: Archivo Completo de Ejemplo

```json
{
  "badge": {
    "text": "Oferta Especial",
    "icon": true
  },
  "title": {
    "main": "Tecnología de",
    "highlight": "Última Generación"
  },
  "description": "Aprovecha nuestros mejores precios en equipos de última generación. Calidad garantizada.",
  "buttons": [
    {
      "text": "Ver Ofertas",
      "href": "tienda.html?ofertas=true",
      "primary": true
    },
    {
      "text": "Saber Más",
      "href": "#",
      "primary": false
    }
  ],
  "product": {
    "image": "./src/assets/images/gaming-setup.jpg",
    "alt": "Setup Gaming Completo",
    "badge": "OFERTA ESPECIAL",
    "category": "Gaming Bundle",
    "name": "Ultimate Gaming Kit"
  }
}
```

#### Paso 9: Guardar y Verificar

1. Guarda el archivo `promo-config.json`
2. Cierra el editor
3. Abre tu navegador
4. Ve a la página principal (index.html)
5. Recarga la página (F5 o Ctrl+R)
6. Desplázate hacia abajo hasta encontrar la sección promocional
7. Tu nueva configuración debería aparecer

---

## ⚠️ Errores Comunes y Cómo Solucionarlos

### Error 1: Imagen No Se Muestra

**Problema:** La imagen del banner o producto no aparece.

**Posibles Causas:**
1. La ruta de la imagen está incorrecta
2. El archivo de imagen no existe en esa ubicación
3. El nombre del archivo tiene mayúsculas/minúsculas diferentes

**Solución:**
1. Verifica que la ruta comience con `"./src/assets/images/"`
2. Confirma que el archivo existe en esa carpeta
3. Verifica que el nombre del archivo coincida exactamente (incluyendo mayúsculas)

**Correcto:**
```json
"image": "./src/assets/images/banner.jpg"
```

**Incorrecto:**
```json
"image": "./src/assets/images/Banner.jpg"  ← Mayúscula diferente
"image": "src/assets/images/banner.jpg"    ← Falta el punto inicial
"image": "./src/assets/banner.jpg"          ← Ruta incorrecta
```

### Error 2: Falta Coma Entre Slides

**Problema:** Si olvidas la coma entre banners, el archivo no funcionará.

**Solución:** Siempre agrega una coma después de cada banner, excepto el último.

**Correcto:**
```json
{
  "slides": [
    {
      "image": "...",
      "title": "..."
    },    ← Coma aquí
    {
      "image": "...",
      "title": "..."
    }     ← Sin coma aquí (es el último)
  ]
}
```

**Incorrecto:**
```json
{
  "slides": [
    {
      "image": "...",
      "title": "..."
    }     ← Falta la coma
    {
      "image": "...",
      "title": "..."
    }
  ]
}
```

### Error 3: Link Incorrecto en Botones

**Problema:** Si el link del botón está mal escrito, no funcionará.

**Solución:** Verifica que los links sean correctos.

**Ejemplos de Links Correctos:**
```json
"href": "tienda.html"                    ← Página de tienda
"href": "tienda.html?ofertas=true"       ← Tienda con filtro de ofertas
"href": "index.html"                     ← Página principal
"href": "#technology-root"               ← Sección de la misma página
"href": "https://ejemplo.com"            ← Link externo
```

### Error 4: Campo Faltante

**Problema:** Si falta un campo obligatorio, el banner puede no mostrarse correctamente.

**Solución:** Asegúrate de incluir todos los campos requeridos.

**Campos Obligatorios para Hero Banners:**
- `"image"` ✓
- `"title"` ✓
- `"titleHighlight"` ✓
- `"description"` ✓
- `"buttons"` ✓

**Campos Obligatorios para Sección Promocional:**
- `"badge"` ✓
- `"title"` ✓
- `"description"` ✓
- `"buttons"` ✓
- `"product"` ✓

### Error 5: Valor de "primary" Incorrecto

**Problema:** Si `"primary"` no es `true` o `false`, puede causar errores.

**Solución:** Siempre usa `true` o `false` (sin comillas).

**Correcto:**
```json
"primary": true
"primary": false
```

**Incorrecto:**
```json
"primary": "true"    ← No uses comillas
"primary": 1         ← No uses números
"primary": "yes"     ← No uses texto
```

---

## 📝 Resumen Rápido

### Para Agregar un Hero Banner:

1. Prepara la imagen (1920x600 píxeles)
2. Guárdala en `src/assets/images/`
3. Abre `src/data/hero-config.json`
4. Agrega un nuevo objeto en la lista `"slides"`
5. Completa todos los campos
6. Guarda y recarga la página

### Para Configurar la Sección Promocional:

1. Prepara la imagen del producto (800x600 píxeles)
2. Guárdala en `src/assets/images/`
3. Abre `src/data/promo-config.json`
4. Modifica todos los campos según tu necesidad
5. Guarda y recarga la página

---

## ✅ Checklist Antes de Guardar

### Para Hero Banners:
- [ ] La ruta de la imagen es correcta
- [ ] El archivo de imagen existe
- [ ] El título tiene dos partes (title y titleHighlight)
- [ ] La descripción está completa
- [ ] Hay al menos un botón configurado
- [ ] Los links de los botones son correctos
- [ ] Hay una coma después de cada banner (excepto el último)

### Para Sección Promocional:
- [ ] El badge tiene texto
- [ ] El título tiene dos partes (main y highlight)
- [ ] La descripción está completa
- [ ] Hay al menos un botón configurado
- [ ] La imagen del producto existe
- [ ] Todos los campos del producto están completos
- [ ] Los valores de "primary" son `true` o `false` (sin comillas)

---

## 💡 Consejos Importantes

### Para las Imágenes:

1. **Tamaño de Hero Banners:**
   - Ancho: 1920 píxeles
   - Alto: 600 píxeles
   - Formato: JPG o PNG
   - Peso: Menos de 500KB para carga rápida

2. **Tamaño de Imágenes de Producto:**
   - Ancho: 800 píxeles
   - Alto: 600 píxeles
   - Formato: JPG o PNG
   - Peso: Menos de 300KB

3. **Nombres de Archivos:**
   - Usa nombres descriptivos: `banner-ofertas.jpg`
   - Evita espacios: usa guiones `banner-ofertas.jpg` en lugar de `banner ofertas.jpg`
   - Usa minúsculas para evitar problemas

### Para los Textos:

1. **Títulos:**
   - Mantén los títulos cortos y directos
   - La parte destacada debe ser impactante

2. **Descripciones:**
   - Máximo 150 caracteres para mejor legibilidad
   - Sé claro y directo

3. **Botones:**
   - Texto corto: "Ver Más", "Explorar", "Comprar"
   - El botón principal debe tener la acción más importante

### Para los Links:

1. **Links Internos:**
   - `"tienda.html"` - Página de tienda
   - `"tienda.html?ofertas=true"` - Tienda con filtro de ofertas
   - `"index.html"` - Página principal
   - `"#seccion"` - Sección de la misma página

2. **Links Externos:**
   - Siempre incluye `https://` o `http://`
   - Ejemplo: `"https://ejemplo.com"`

---

## 🔍 Cómo Verificar que Funcionó

### Para Hero Banners:

1. Ve a la página principal
2. El banner debería aparecer en la parte superior
3. Si hay múltiples banners, deberían cambiar automáticamente cada 5 segundos
4. Los botones deberían funcionar al hacer clic
5. Las imágenes deberían cargar correctamente

### Para Sección Promocional:

1. Ve a la página principal
2. Desplázate hacia abajo después del carrusel
3. La sección promocional debería aparecer con fondo oscuro
4. El producto destacado debería mostrarse a la derecha
5. Los botones deberían funcionar correctamente

---

## 🆘 Si Algo No Funciona

### El Banner No Aparece:

1. Abre la consola del navegador (presiona F12)
2. Busca errores en rojo
3. Verifica que el archivo JSON esté bien formateado
4. Revisa que todas las comas estén correctas
5. Verifica que las rutas de las imágenes sean correctas

### La Imagen No Se Muestra:

1. Verifica que el archivo existe en la carpeta correcta
2. Confirma que la ruta en el JSON coincida exactamente
3. Verifica que el nombre del archivo no tenga espacios o caracteres especiales

### Los Botones No Funcionan:

1. Verifica que los links estén correctos
2. Para links internos, asegúrate de que las páginas existan
3. Para links externos, incluye `https://` o `http://`

---

## 📚 Resumen Final

**Archivos de Configuración:**
- `src/data/hero-config.json` - Para los banners del carrusel principal
- `src/data/promo-config.json` - Para la sección promocional

**Carpetas de Imágenes:**
- `src/assets/images/` - Guarda aquí todas las imágenes de banners y productos promocionales

**Reglas de Oro:**
- Siempre verifica las rutas de las imágenes
- Usa comas correctamente entre elementos
- Los valores de `"primary"` deben ser `true` o `false` (sin comillas)
- Mantén los textos cortos y claros

---

**Última Actualización:** 2025

