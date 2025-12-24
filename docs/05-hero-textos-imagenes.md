# 🎬 Cómo Llenar el Componente Hero - Textos e Imágenes Principales

## 🎯 Introducción

El Hero es el carrusel principal que aparece en la parte superior de la página principal. Es lo primero que ven los visitantes, por lo que es muy importante configurarlo correctamente con imágenes atractivas y textos claros.

---

## 📋 ¿Qué es el Hero?

El Hero es un carrusel de banners grandes que:
- Se muestra automáticamente al cargar la página
- Cambia de slide cada 5 segundos
- Permite navegar con flechas laterales
- Tiene indicadores en la parte inferior
- Puede tener múltiples slides (banners)

---

## 📁 Archivo de Configuración

### Ubicación

```
src/data/hero-config.json
```

### Estructura Básica

El archivo contiene una lista de slides (banners). Cada slide tiene:
- Imagen de fondo
- Título (dividido en dos partes)
- Descripción
- Botones de acción

---

## 🖼️ Paso 1: Preparar las Imágenes

### Requisitos de las Imágenes

#### Tamaño Recomendado:
- **Ancho:** 1920 píxeles
- **Alto:** 600 píxeles
- **Proporción:** 16:5 (aproximadamente)

#### Formato:
- **JPG** (recomendado para fotografías)
- **PNG** (si necesitas transparencia)

#### Peso del Archivo:
- **Máximo:** 500KB por imagen
- **Recomendado:** 200-300KB para carga rápida

### Dónde Guardar las Imágenes

1. Ve a la carpeta del proyecto
2. Navega hasta: `src/assets/images/`
3. Guarda todas las imágenes de banners ahí

**Ejemplo de estructura:**
```
src/assets/images/
├── banner.jpg
├── banner2.jpg
├── banner3.jpg
├── banner-ofertas.jpg
└── banner-nuevo.jpg
```

### Consejos para Elegir Imágenes

1. **Calidad Alta:** Usa imágenes nítidas y profesionales
2. **Contraste:** Las imágenes deben tener buen contraste para que el texto se lea bien
3. **Espacio para Texto:** Deja espacio en el centro o lados para que el texto no se superponga con elementos importantes
4. **Tema Relevante:** Las imágenes deben relacionarse con tu negocio o productos
5. **Colores:** Evita imágenes muy oscuras o muy claras que dificulten la lectura del texto

---

## ✍️ Paso 2: Configurar los Textos

### Estructura del Título

El título se divide en dos partes:

1. **`"title"`** - Primera parte del título (texto normal)
2. **`"titleHighlight"`** - Segunda parte del título (texto destacado en color morado)

**Cómo se ve en la página:**
```
Tecnología que transforma
        ↑              ↑
    (normal)    (destacado)
```

### Ejemplos de Títulos

**Ejemplo 1:**
```json
"title": "Tecnología que",
"titleHighlight": "transforma"
```
**Resultado:** "Tecnología que **transforma**"

**Ejemplo 2:**
```json
"title": "Ofertas",
"titleHighlight": "imperdibles"
```
**Resultado:** "Ofertas **imperdibles**"

**Ejemplo 3:**
```json
"title": "Innovación",
"titleHighlight": "sin límites"
```
**Resultado:** "Innovación **sin límites**"

### Consejos para Escribir Títulos

1. **Cortos y Directos:** Máximo 3-4 palabras por parte
2. **Impactantes:** Usa palabras que generen interés
3. **Claros:** Deben entenderse de inmediato
4. **Relevantes:** Relacionados con tu mensaje o promoción

### Configurar la Descripción

La descripción aparece debajo del título y debe ser:
- **Clara y concisa:** Máximo 150 caracteres
- **Informativa:** Explica qué ofrece la promoción
- **Atractiva:** Invita a la acción

**Ejemplos:**

```json
"description": "Descubre la mejor selección de equipos y accesorios para llevar tu productividad al siguiente nivel."
```

```json
"description": "Aprovecha descuentos increíbles en laptops, componentes y periféricos seleccionados."
```

```json
"description": "Encuentra lo último en gadgets y tecnología de punta para mantenerte siempre actualizado."
```

---

## 🔘 Paso 3: Configurar los Botones

### Estructura de los Botones

Cada slide puede tener uno o más botones. Cada botón tiene:

- **`"text"`** - El texto que aparece en el botón
- **`"href"`** - El link al que lleva el botón
- **`"primary"`** - Si es `true`, el botón será morado (principal). Si es `false`, será transparente (secundario)

### Tipos de Botones

#### Botón Principal (`"primary": true`)
- Color morado (#4A24B3)
- Fondo sólido
- Más visible y destacado
- Usa para la acción principal

#### Botón Secundario (`"primary": false`)
- Transparente con borde blanco
- Menos destacado
- Usa para acciones secundarias

### Ejemplos de Botones

**Un solo botón principal:**
```json
"buttons": [
  {
    "text": "Ver Catálogo",
    "href": "tienda.html",
    "primary": true
  }
]
```

**Dos botones (principal y secundario):**
```json
"buttons": [
  {
    "text": "Ver Ofertas",
    "href": "tienda.html?ofertas=true",
    "primary": true
  },
  {
    "text": "Explorar",
    "href": "#technology-root",
    "primary": false
  }
]
```

### Links Comunes para Botones

| Link | Descripción |
|------|-------------|
| `"tienda.html"` | Página de tienda completa |
| `"tienda.html?ofertas=true"` | Tienda filtrada por ofertas |
| `"index.html"` | Página principal |
| `"#technology-root"` | Sección de la misma página |
| `"https://ejemplo.com"` | Link externo (con https://) |

### Consejos para los Botones

1. **Texto Corto:** 1-3 palabras máximo
2. **Acción Clara:** "Ver Catálogo", "Comprar Ahora", "Explorar"
3. **Un Botón Principal:** Solo uno debe ser `primary: true`
4. **Máximo 2 Botones:** No satures con demasiados botones

---

## 📝 Paso 4: Configurar el Archivo Completo

### Abrir el Archivo

1. Ve a la carpeta del proyecto
2. Abre: `src/data/hero-config.json`
3. Ábrelo con un editor de texto

### Estructura Completa del Archivo

```json
{
  "slides": [
    {
      "image": "./src/assets/images/banner.jpg",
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
  ]
}
```

### Ejemplo Completo de un Slide

```json
{
  "image": "./src/assets/images/banner-ofertas.jpg",
  "title": "Ofertas de",
  "titleHighlight": "Verano",
  "description": "Aprovecha descuentos increíbles en todos nuestros productos seleccionados. Calidad garantizada y envío inmediato.",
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

### Agregar Múltiples Slides

Puedes tener tantos slides como quieras. Cada uno se agrega después del anterior con una coma:

```json
{
  "slides": [
    {
      "image": "./src/assets/images/banner1.jpg",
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
      "image": "./src/assets/images/banner2.jpg",
      "title": "Ofertas",
      "titleHighlight": "imperdibles",
      "description": "Aprovecha descuentos increíbles en productos seleccionados.",
      "buttons": [
        {
          "text": "Ver Ofertas",
          "href": "tienda.html?ofertas=true",
          "primary": true
        }
      ]
    },
    {
      "image": "./src/assets/images/banner3.jpg",
      "title": "Innovación",
      "titleHighlight": "sin límites",
      "description": "Encuentra lo último en gadgets y tecnología de punta.",
      "buttons": [
        {
          "text": "Lo Nuevo",
          "href": "tienda.html",
          "primary": true
        }
      ]
    }
  ]
}
```

**Importante:** 
- Hay una coma `,` después de cada slide excepto el último
- Cada slide está entre llaves `{ }`
- Todos los slides están dentro de corchetes `[ ]`

---

## 🎨 Paso 5: Ejemplo Completo Paso a Paso

Vamos a crear un slide completo desde cero:

### Situación: Quieres crear un banner de "Black Friday"

#### Paso 5.1: Preparar la Imagen

1. Busca o crea una imagen de Black Friday
2. Asegúrate que tenga:
   - 1920x600 píxeles
   - Menos de 500KB
   - Buena calidad
3. Guárdala como: `black-friday.jpg`
4. Colócala en: `src/assets/images/black-friday.jpg`

#### Paso 5.2: Configurar el Título

Decide el título:
- Primera parte: "Black Friday"
- Segunda parte (destacada): "2025"

```json
"title": "Black Friday",
"titleHighlight": "2025"
```

#### Paso 5.3: Escribir la Descripción

Escribe una descripción atractiva:

```json
"description": "Los mejores descuentos del año. Hasta 50% OFF en productos seleccionados. Oferta por tiempo limitado."
```

#### Paso 5.4: Configurar los Botones

Configura los botones:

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

#### Paso 5.5: Slide Completo

```json
{
  "image": "./src/assets/images/black-friday.jpg",
  "title": "Black Friday",
  "titleHighlight": "2025",
  "description": "Los mejores descuentos del año. Hasta 50% OFF en productos seleccionados. Oferta por tiempo limitado.",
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
}
```

#### Paso 5.6: Agregar al Archivo

1. Abre `src/data/hero-config.json`
2. Busca la lista `"slides"`
3. Agrega una coma después del último slide
4. Pega tu nuevo slide
5. Guarda el archivo

---

## ⚠️ Errores Comunes y Soluciones

### Error 1: La Imagen No Se Muestra

**Problema:** El banner aparece pero sin imagen o con imagen rota.

**Causas Posibles:**
1. La ruta está incorrecta
2. El archivo no existe
3. El nombre tiene mayúsculas/minúsculas diferentes

**Solución:**
1. Verifica que la ruta comience con `"./src/assets/images/"`
2. Confirma que el archivo existe en esa carpeta
3. Verifica que el nombre coincida exactamente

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

**Problema:** El archivo no funciona y aparece error en la consola.

**Solución:** Siempre agrega una coma después de cada slide, excepto el último.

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

### Error 3: Campo Faltante

**Problema:** El slide no se muestra correctamente o falta información.

**Solución:** Asegúrate de incluir todos los campos obligatorios.

**Campos Obligatorios:**
- ✓ `"image"`
- ✓ `"title"`
- ✓ `"titleHighlight"`
- ✓ `"description"`
- ✓ `"buttons"`

### Error 4: Valor de "primary" Incorrecto

**Problema:** El botón no se muestra con el estilo correcto.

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

### Error 5: Link Incorrecto

**Problema:** El botón no funciona o lleva a una página incorrecta.

**Solución:** Verifica que los links sean correctos.

**Links Correctos:**
```json
"href": "tienda.html"                    ← Página de tienda
"href": "tienda.html?ofertas=true"       ← Tienda con filtro
"href": "index.html"                     ← Página principal
"href": "#technology-root"                ← Sección de la página
"href": "https://ejemplo.com"            ← Link externo (con https://)
```

**Links Incorrectos:**
```json
"href": "tienda"                          ← Falta la extensión .html
"href": "ejemplo.com"                     ← Falta https:// para links externos
"href": "tienda.html?ofertas=verdadero"   ← Usa "true" no "verdadero"
```

### Error 6: Texto Demasiado Largo

**Problema:** El texto se ve cortado o no se lee bien.

**Solución:** Mantén los textos cortos.

**Recomendaciones:**
- **Título:** Máximo 3-4 palabras por parte
- **Descripción:** Máximo 150 caracteres
- **Botón:** Máximo 3 palabras

---

## ✅ Checklist Antes de Guardar

Revisa cada punto antes de guardar:

### Para las Imágenes:
- [ ] La imagen existe en `src/assets/images/`
- [ ] La ruta en el JSON es correcta (comienza con `"./src/assets/images/"`)
- [ ] El nombre del archivo coincide exactamente
- [ ] La imagen tiene buen tamaño (1920x600 píxeles recomendado)
- [ ] El peso de la imagen es razonable (menos de 500KB)

### Para los Textos:
- [ ] El título tiene dos partes (`title` y `titleHighlight`)
- [ ] El título es corto y claro
- [ ] La descripción está completa
- [ ] La descripción no excede 150 caracteres

### Para los Botones:
- [ ] Hay al menos un botón configurado
- [ ] El texto del botón es corto (1-3 palabras)
- [ ] El link (`href`) es correcto
- [ ] Solo un botón tiene `"primary": true` (el principal)
- [ ] Los valores de `"primary"` son `true` o `false` (sin comillas)

### Para el Archivo:
- [ ] Hay una coma después de cada slide (excepto el último)
- [ ] Todas las llaves `{ }` están cerradas
- [ ] Todos los corchetes `[ ]` están cerrados
- [ ] Todas las comillas están correctas
- [ ] No hay comas de más al final

---

## 💡 Consejos Profesionales

### Para las Imágenes:

1. **Optimiza las Imágenes:**
   - Usa herramientas como TinyPNG o ImageOptim
   - Reduce el peso sin perder calidad visible
   - Formato JPG para fotografías, PNG solo si necesitas transparencia

2. **Composición:**
   - Deja espacio en el centro para el texto
   - Evita elementos muy contrastados donde va el texto
   - Usa imágenes con profundidad de campo para que el texto destaque

3. **Consistencia:**
   - Mantén un estilo similar entre todos los banners
   - Usa la misma paleta de colores
   - Mismo nivel de calidad en todas las imágenes

### Para los Textos:

1. **Jerarquía:**
   - El título debe ser lo más importante
   - La descripción complementa el título
   - Los botones son la llamada a la acción

2. **Lenguaje:**
   - Usa un tono profesional pero cercano
   - Evita jerga técnica excesiva
   - Sé directo y claro

3. **Longitud:**
   - Títulos: Cortos e impactantes
   - Descripciones: Informativas pero concisas
   - Botones: Acciones claras

### Para los Botones:

1. **Priorización:**
   - El botón principal debe ser la acción más importante
   - El botón secundario es opcional
   - No uses más de 2 botones por slide

2. **Textos de Botones Efectivos:**
   - "Ver Catálogo"
   - "Comprar Ahora"
   - "Explorar"
   - "Saber Más"
   - "Ver Ofertas"

3. **Links Estratégicos:**
   - El botón principal debe llevar a la acción más importante
   - El botón secundario puede ser informativo o exploratorio

---

## 🔍 Cómo Verificar que Funcionó

### Verificación Visual:

1. **Abre la página principal** (index.html)
2. **El carrusel debería aparecer** en la parte superior
3. **La primera imagen debería mostrarse** inmediatamente
4. **El texto debería ser legible** sobre la imagen
5. **Los botones deberían ser visibles** y funcionar al hacer clic

### Verificación Funcional:

1. **Carrusel Automático:**
   - Espera 5 segundos
   - El siguiente slide debería aparecer automáticamente

2. **Navegación Manual:**
   - Haz clic en las flechas laterales
   - El carrusel debería cambiar de slide
   - Haz clic en los indicadores inferiores
   - Debería saltar al slide correspondiente

3. **Botones:**
   - Haz clic en cada botón
   - Debería llevarte a la página o sección correcta

### Verificación Técnica:

1. **Abre la consola del navegador** (presiona F12)
2. **Busca errores en rojo**
3. **Si hay errores, revisa:**
   - El formato del JSON
   - Las rutas de las imágenes
   - La sintaxis del archivo

---

## 🆘 Solución de Problemas

### El Carrusel No Aparece:

1. Verifica que el archivo `hero-config.json` existe
2. Revisa que el formato JSON sea correcto
3. Abre la consola del navegador (F12) y busca errores
4. Verifica que el archivo esté guardado correctamente

### Las Imágenes No Cargan:

1. Verifica que las imágenes existan en `src/assets/images/`
2. Confirma que las rutas en el JSON sean correctas
3. Verifica que los nombres de archivo coincidan exactamente
4. Prueba abriendo la imagen directamente en el navegador

### Los Textos No Se Ven Bien:

1. Verifica que la imagen tenga buen contraste
2. Asegúrate de que el texto no esté sobre áreas muy claras u oscuras
3. Considera cambiar la imagen si el texto no es legible

### Los Botones No Funcionan:

1. Verifica que los links (`href`) sean correctos
2. Para links internos, asegúrate de que las páginas existan
3. Para links externos, incluye `https://` o `http://`
4. Prueba los links directamente en el navegador

---

## 📚 Resumen Final

**Archivo de Configuración:**
- `src/data/hero-config.json` - Contiene toda la configuración del carrusel

**Carpeta de Imágenes:**
- `src/assets/images/` - Guarda aquí todas las imágenes de banners

**Estructura de un Slide:**
```json
{
  "image": "./src/assets/images/nombre-imagen.jpg",
  "title": "Primera parte",
  "titleHighlight": "Parte destacada",
  "description": "Descripción de la promoción.",
  "buttons": [
    {
      "text": "Texto del Botón",
      "href": "tienda.html",
      "primary": true
    }
  ]
}
```

**Reglas de Oro:**
- Imágenes: 1920x600 píxeles, menos de 500KB
- Textos: Cortos, claros e impactantes
- Botones: Máximo 2, uno principal y uno secundario
- Comas: Después de cada slide excepto el último
- Rutas: Siempre comienzan con `"./src/assets/images/"`

---

**Última Actualización:** 2025

