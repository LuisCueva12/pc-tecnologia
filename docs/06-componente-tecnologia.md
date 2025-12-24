# 💻 Cómo Llenar el Componente de Tecnología

## 🎯 Introducción

El componente de Tecnología es una sección que aparece en la página principal después del Hero. Muestra categorías destacadas con imágenes grandes y una sección promocional especial. Esta guía te enseñará cómo configurarlo paso a paso.

---

## 📋 ¿Qué es el Componente de Tecnología?

Es una sección visual que muestra:
- **Título y subtítulo** de la sección
- **Categorías destacadas** (2 categorías con imágenes grandes)
- **Promoción especial** (un banner destacado al final)

Esta sección ayuda a destacar categorías importantes y promociones especiales de manera visual y atractiva.

---

## 📁 Archivo de Configuración

### Ubicación

```
src/data/technology-config.json
```

### Estructura Básica

El archivo contiene:
- Título y subtítulo de la sección
- Lista de categorías destacadas (máximo 2)
- Una promoción especial

---

## ✍️ Paso 1: Configurar Título y Subtítulo

### Estructura

```json
{
  "title": "Tecnología",
  "subtitle": "Potencia y rendimiento para tu día a día"
}
```

### Explicación de Campos

#### `"title"` - Título Principal
- El título grande que aparece arriba
- Debe ser corto y directo
- Ejemplo: `"Tecnología"`, `"Productos"`, `"Categorías"`

#### `"subtitle"` - Subtítulo
- Texto descriptivo que aparece debajo del título
- Explica qué ofrece la sección
- Ejemplo: `"Potencia y rendimiento para tu día a día"`

### Ejemplos

**Ejemplo 1:**
```json
"title": "Tecnología",
"subtitle": "Potencia y rendimiento para tu día a día"
```

**Ejemplo 2:**
```json
"title": "Productos Destacados",
"subtitle": "Encuentra lo mejor para tu setup"
```

**Ejemplo 3:**
```json
"title": "Categorías Premium",
"subtitle": "Equipos de última generación"
```

### Consejos

1. **Título:** Máximo 2-3 palabras
2. **Subtítulo:** Máximo 10-15 palabras
3. **Claridad:** Deben ser fáciles de entender
4. **Relevancia:** Relacionados con tu negocio

---

## 🖼️ Paso 2: Configurar las Categorías Destacadas

### Estructura de una Categoría

```json
{
  "name": "Nombre de la Categoría",
  "description": "Descripción breve",
  "image": "./src/assets/images/nombre-imagen.jpg",
  "link": "tienda.html?categoria=Nombre"
}
```

### Explicación de Cada Campo

#### `"name"` - Nombre de la Categoría
- El nombre que aparece en la tarjeta
- Debe coincidir con una categoría existente en tus productos
- Ejemplo: `"Computadoras"`, `"Accesorios"`, `"Gaming"`

#### `"description"` - Descripción
- Texto breve que describe la categoría
- Aparece debajo del nombre
- Máximo 10-15 palabras
- Ejemplo: `"Equipos de alto rendimiento"`

#### `"image"` - Imagen de la Categoría
- Ruta de la imagen que se muestra
- Debe estar en `src/assets/images/`
- Tamaño recomendado: 800x600 píxeles
- Ejemplo: `"./src/assets/images/categoria-computadoras.jpg"`

#### `"link"` - Link de la Categoría
- URL a donde lleva al hacer clic
- Debe filtrar por esa categoría
- Formato: `"tienda.html?categoria=Nombre"`
- El nombre debe coincidir exactamente con la categoría

### Preparar las Imágenes

#### Requisitos:
- **Tamaño:** 800x600 píxeles (recomendado)
- **Formato:** JPG o PNG
- **Peso:** Menos de 300KB
- **Ubicación:** `src/assets/images/`

#### Consejos:
1. Usa imágenes que representen bien la categoría
2. Buena calidad y nitidez
3. Colores atractivos
4. Espacio para el texto (el texto se superpone en la parte inferior)

### Ejemplo Completo de Categorías

```json
"categories": [
  {
    "name": "Computadoras",
    "description": "Equipos de alto rendimiento",
    "image": "./src/assets/images/categoria-computadoras.jpg",
    "link": "tienda.html?categoria=Computadoras"
  },
  {
    "name": "Accesorios",
    "description": "Complementa tu setup",
    "image": "./src/assets/images/categoria-accesorios.jpg",
    "link": "tienda.html?categoria=Accesorios"
  }
]
```

### Importante sobre las Categorías

- **Máximo 2 categorías:** Solo puedes tener 2 categorías en esta sección
- **Deben existir:** Las categorías deben existir en tus productos
- **Nombres exactos:** El nombre debe coincidir exactamente con el usado en los productos

---

## ⭐ Paso 3: Configurar la Promoción Especial

### Estructura

```json
"promo": {
  "name": "Ofertas Especiales",
  "description": "Hasta 50% de descuento",
  "image": "./src/assets/images/categoria-ofertas.jpg",
  "link": "tienda.html"
}
```

### Explicación de Cada Campo

#### `"name"` - Nombre de la Promoción
- Título grande de la promoción
- Aparece en la parte inferior de la imagen
- Ejemplo: `"Ofertas Especiales"`, `"Black Friday"`, `"Nuevos Ingresos"`

#### `"description"` - Descripción
- Texto descriptivo de la promoción
- Aparece debajo del nombre
- Ejemplo: `"Hasta 50% de descuento"`, `"Productos exclusivos"`

#### `"image"` - Imagen de la Promoción
- Ruta de la imagen del banner promocional
- Debe estar en `src/assets/images/`
- Tamaño recomendado: 1200x400 píxeles (más ancha que las categorías)
- Ejemplo: `"./src/assets/images/categoria-ofertas.jpg"`

#### `"link"` - Link de la Promoción
- URL a donde lleva al hacer clic
- Puede ser la tienda completa o una página específica
- Ejemplo: `"tienda.html"`, `"tienda.html?ofertas=true"`

### Preparar la Imagen de Promoción

#### Requisitos:
- **Tamaño:** 1200x400 píxeles (recomendado)
- **Formato:** JPG o PNG
- **Peso:** Menos de 400KB
- **Ubicación:** `src/assets/images/`

#### Consejos:
1. Imagen más ancha que las de categorías
2. Diseño atractivo y llamativo
3. Colores que destaquen
4. Texto legible si incluye texto en la imagen

### Ejemplo Completo de Promoción

```json
"promo": {
  "name": "Ofertas Especiales",
  "description": "Hasta 50% de descuento",
  "image": "./src/assets/images/categoria-ofertas.jpg",
  "link": "tienda.html?ofertas=true"
}
```

---

## 📝 Paso 4: Archivo Completo

### Estructura Completa

```json
{
  "title": "Título de la Sección",
  "subtitle": "Subtítulo descriptivo",
  "categories": [
    {
      "name": "Categoría 1",
      "description": "Descripción de la categoría 1",
      "image": "./src/assets/images/imagen-categoria-1.jpg",
      "link": "tienda.html?categoria=Categoría 1"
    },
    {
      "name": "Categoría 2",
      "description": "Descripción de la categoría 2",
      "image": "./src/assets/images/imagen-categoria-2.jpg",
      "link": "tienda.html?categoria=Categoría 2"
    }
  ],
  "promo": {
    "name": "Nombre de la Promoción",
    "description": "Descripción de la promoción",
    "image": "./src/assets/images/imagen-promo.jpg",
    "link": "tienda.html"
  }
}
```

### Ejemplo Real Completo

```json
{
  "title": "Tecnología",
  "subtitle": "Potencia y rendimiento para tu día a día",
  "categories": [
    {
      "name": "Computadoras",
      "description": "Equipos de alto rendimiento",
      "image": "./src/assets/images/categoria-computadoras.jpg",
      "link": "tienda.html?categoria=Computadoras"
    },
    {
      "name": "Accesorios",
      "description": "Complementa tu setup",
      "image": "./src/assets/images/categoria-accesorios.jpg",
      "link": "tienda.html?categoria=Accesorios"
    }
  ],
  "promo": {
    "name": "Ofertas Especiales",
    "description": "Hasta 50% de descuento",
    "image": "./src/assets/images/categoria-ofertas.jpg",
    "link": "tienda.html?ofertas=true"
  }
}
```

---

## 🎨 Paso 5: Ejemplo Paso a Paso

Vamos a configurar el componente desde cero:

### Situación: Quieres destacar "Gaming" y "Oficina", con una promoción de "Black Friday"

#### Paso 5.1: Preparar las Imágenes

1. **Imagen de Gaming:**
   - Busca o crea una imagen de productos gaming
   - Tamaño: 800x600 píxeles
   - Guárdala como: `categoria-gaming.jpg`
   - Colócala en: `src/assets/images/categoria-gaming.jpg`

2. **Imagen de Oficina:**
   - Busca o crea una imagen de productos de oficina
   - Tamaño: 800x600 píxeles
   - Guárdala como: `categoria-oficina.jpg`
   - Colócala en: `src/assets/images/categoria-oficina.jpg`

3. **Imagen de Promoción:**
   - Busca o crea una imagen de Black Friday
   - Tamaño: 1200x400 píxeles
   - Guárdala como: `black-friday-promo.jpg`
   - Colócala en: `src/assets/images/black-friday-promo.jpg`

#### Paso 5.2: Configurar Título y Subtítulo

```json
"title": "Productos Destacados",
"subtitle": "Encuentra lo mejor para cada necesidad"
```

#### Paso 5.3: Configurar Categorías

```json
"categories": [
  {
    "name": "Gaming",
    "description": "Equipos para gamers profesionales",
    "image": "./src/assets/images/categoria-gaming.jpg",
    "link": "tienda.html?categoria=Gaming"
  },
  {
    "name": "Oficina",
    "description": "Productividad y eficiencia",
    "image": "./src/assets/images/categoria-oficina.jpg",
    "link": "tienda.html?categoria=Oficina"
  }
]
```

#### Paso 5.4: Configurar Promoción

```json
"promo": {
  "name": "Black Friday",
  "description": "Hasta 70% de descuento en productos seleccionados",
  "image": "./src/assets/images/black-friday-promo.jpg",
  "link": "tienda.html?ofertas=true"
}
```

#### Paso 5.5: Archivo Completo

```json
{
  "title": "Productos Destacados",
  "subtitle": "Encuentra lo mejor para cada necesidad",
  "categories": [
    {
      "name": "Gaming",
      "description": "Equipos para gamers profesionales",
      "image": "./src/assets/images/categoria-gaming.jpg",
      "link": "tienda.html?categoria=Gaming"
    },
    {
      "name": "Oficina",
      "description": "Productividad y eficiencia",
      "image": "./src/assets/images/categoria-oficina.jpg",
      "link": "tienda.html?categoria=Oficina"
    }
  ],
  "promo": {
    "name": "Black Friday",
    "description": "Hasta 70% de descuento en productos seleccionados",
    "image": "./src/assets/images/black-friday-promo.jpg",
    "link": "tienda.html?ofertas=true"
  }
}
```

#### Paso 5.6: Guardar y Verificar

1. Abre `src/data/technology-config.json`
2. Reemplaza todo el contenido con tu configuración
3. Guarda el archivo
4. Recarga la página principal
5. Verifica que todo se vea correctamente

---

## ⚠️ Errores Comunes y Soluciones

### Error 1: La Categoría No Existe

**Problema:** Haces clic en una categoría y no muestra productos o muestra error.

**Causa:** El nombre de la categoría no coincide con el usado en los productos.

**Solución:**
1. Verifica que la categoría exista en `products.json`
2. El nombre debe coincidir exactamente (mayúsculas y minúsculas)
3. Revisa que haya productos con esa categoría

**Correcto:**
```json
"name": "Computadoras",
"link": "tienda.html?categoria=Computadoras"
```

**Incorrecto:**
```json
"name": "Computadoras",
"link": "tienda.html?categoria=computadoras"  ← Minúsculas diferentes
```

### Error 2: Imagen No Se Muestra

**Problema:** La imagen no aparece o se ve rota.

**Causas:**
1. La ruta está incorrecta
2. El archivo no existe
3. El nombre tiene mayúsculas/minúsculas diferentes

**Solución:**
1. Verifica que la ruta comience con `"./src/assets/images/"`
2. Confirma que el archivo existe
3. Verifica que el nombre coincida exactamente

**Correcto:**
```json
"image": "./src/assets/images/categoria-computadoras.jpg"
```

**Incorrecto:**
```json
"image": "./src/assets/images/Categoria-Computadoras.jpg"  ← Mayúsculas diferentes
"image": "src/assets/images/categoria-computadoras.jpg"    ← Falta el punto inicial
```

### Error 3: Más de 2 Categorías

**Problema:** Agregaste más de 2 categorías y no se muestran todas.

**Causa:** El componente solo muestra máximo 2 categorías.

**Solución:** Solo agrega 2 categorías en la lista.

**Correcto:**
```json
"categories": [
  {
    "name": "Categoría 1",
    ...
  },
  {
    "name": "Categoría 2",
    ...
  }
]
```

**Incorrecto:**
```json
"categories": [
  {
    "name": "Categoría 1",
    ...
  },
  {
    "name": "Categoría 2",
    ...
  },
  {
    "name": "Categoría 3",  ← Esta no se mostrará
    ...
  }
]
```

### Error 4: Falta Coma Entre Elementos

**Problema:** El archivo no funciona y aparece error.

**Solución:** Agrega comas correctamente entre elementos.

**Correcto:**
```json
{
  "title": "...",
  "subtitle": "...",
  "categories": [
    {
      "name": "..."
    },    ← Coma aquí
    {
      "name": "..."
    }     ← Sin coma aquí (último elemento)
  ],      ← Coma aquí
  "promo": {
    ...
  }
}
```

### Error 5: Link Incorrecto

**Problema:** El link no funciona o lleva a una página incorrecta.

**Solución:** Verifica que los links sean correctos.

**Links Correctos:**
```json
"link": "tienda.html"                          ← Tienda completa
"link": "tienda.html?categoria=Computadoras"   ← Tienda filtrada
"link": "tienda.html?ofertas=true"             ← Tienda con ofertas
```

**Links Incorrectos:**
```json
"link": "tienda"                               ← Falta .html
"link": "tienda.html?categoria=computadoras"  ← Nombre incorrecto
```

---

## ✅ Checklist Antes de Guardar

Revisa cada punto:

### Título y Subtítulo:
- [ ] El título es corto (2-3 palabras)
- [ ] El subtítulo es descriptivo (10-15 palabras)
- [ ] Ambos son claros y relevantes

### Categorías:
- [ ] Hay exactamente 2 categorías
- [ ] Los nombres coinciden con categorías existentes en productos
- [ ] Las descripciones son breves y claras
- [ ] Las imágenes existen en `src/assets/images/`
- [ ] Las rutas de imágenes son correctas
- [ ] Los links tienen el formato correcto
- [ ] Los nombres en los links coinciden con los nombres de categorías

### Promoción:
- [ ] El nombre es claro y atractivo
- [ ] La descripción es breve
- [ ] La imagen existe en `src/assets/images/`
- [ ] La ruta de la imagen es correcta
- [ ] El link es correcto

### Archivo:
- [ ] Todas las comas están correctas
- [ ] Todas las llaves `{ }` están cerradas
- [ ] Todos los corchetes `[ ]` están cerrados
- [ ] Todas las comillas están correctas

---

## 💡 Consejos Profesionales

### Para las Imágenes:

1. **Consistencia Visual:**
   - Usa un estilo similar en todas las imágenes
   - Misma paleta de colores
   - Mismo nivel de calidad

2. **Composición:**
   - Deja espacio en la parte inferior para el texto
   - Evita elementos muy contrastados donde va el texto
   - Usa imágenes con buena profundidad

3. **Optimización:**
   - Comprime las imágenes antes de subirlas
   - Usa JPG para fotografías
   - Mantén el peso bajo (menos de 300KB)

### Para los Textos:

1. **Claridad:**
   - Títulos cortos y directos
   - Descripciones informativas pero concisas
   - Evita jerga técnica excesiva

2. **Relevancia:**
   - Los textos deben relacionarse con las imágenes
   - Deben ser atractivos e informativos
   - Invitan a hacer clic

### Para las Categorías:

1. **Selección:**
   - Elige las categorías más importantes o populares
   - Considera las que tienen más productos
   - Piensa en qué quieres destacar

2. **Nombres:**
   - Deben coincidir exactamente con los usados en productos
   - Usa mayúsculas y minúsculas correctamente
   - Verifica que existan antes de agregarlas

---

## 🔍 Cómo Verificar que Funcionó

### Verificación Visual:

1. **Abre la página principal** (index.html)
2. **Desplázate hacia abajo** después del Hero
3. **La sección de Tecnología debería aparecer:**
   - Título y subtítulo centrados arriba
   - 2 categorías lado a lado
   - Promoción especial abajo (más ancha)

### Verificación Funcional:

1. **Haz clic en cada categoría:**
   - Debería llevarte a la tienda filtrada por esa categoría
   - Deberían aparecer productos de esa categoría

2. **Haz clic en la promoción:**
   - Debería llevarte a la página configurada
   - Debería funcionar correctamente

3. **Verifica las imágenes:**
   - Todas deberían cargar correctamente
   - Deberían verse nítidas y bien compuestas

---

## 🆘 Solución de Problemas

### La Sección No Aparece:

1. Verifica que el archivo `technology-config.json` existe
2. Revisa que el formato JSON sea correcto
3. Abre la consola del navegador (F12) y busca errores
4. Verifica que el archivo esté guardado correctamente

### Las Imágenes No Cargan:

1. Verifica que las imágenes existan en `src/assets/images/`
2. Confirma que las rutas en el JSON sean correctas
3. Verifica que los nombres de archivo coincidan exactamente
4. Prueba abriendo la imagen directamente en el navegador

### Los Links No Funcionan:

1. Verifica que los links sean correctos
2. Para categorías, asegúrate de que el nombre coincida exactamente
3. Prueba los links directamente en el navegador
4. Verifica que las páginas destino existan

### Las Categorías No Muestran Productos:

1. Verifica que la categoría exista en `products.json`
2. Confirma que haya productos con esa categoría
3. Revisa que el nombre coincida exactamente (mayúsculas y minúsculas)
4. Verifica el formato del link: `tienda.html?categoria=Nombre`

---

## 📚 Resumen Final

**Archivo de Configuración:**
- `src/data/technology-config.json` - Contiene toda la configuración

**Carpeta de Imágenes:**
- `src/assets/images/` - Guarda aquí todas las imágenes

**Estructura:**
- Título y subtítulo
- 2 categorías destacadas (máximo)
- 1 promoción especial

**Reglas de Oro:**
- Máximo 2 categorías
- Nombres de categorías deben coincidir exactamente con productos
- Imágenes: 800x600 para categorías, 1200x400 para promoción
- Rutas siempre comienzan con `"./src/assets/images/"`
- Links de categorías: `"tienda.html?categoria=Nombre"`

---

**Última Actualización:** 2025

