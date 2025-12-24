# 📂 Cómo Agregar Categorías - Guía Completa

## 🎯 ¿Qué es una Categoría?

Una categoría es un grupo que organiza tus productos de manera lógica. 

**Ejemplos de categorías:**
- "Mouse" - agrupa todos los mouse
- "Teclados" - agrupa todos los teclados
- "Cables" - agrupa todos los cables
- "Auriculares" - agrupa todos los auriculares

Cuando un cliente busca productos, puede filtrar por categoría para ver solo los productos de ese tipo.

---

## ✅ Método 1: Agregar Categoría Automáticamente (La Forma Más Fácil)

### ¿Cómo Funciona Este Método?

Cuando agregas un producto nuevo y escribes el nombre de una categoría, si esa categoría no existe, se crea automáticamente. No necesitas hacer nada más.

### ¿Cuándo Usar Este Método?

Usa este método cuando:
- Solo quieres que la categoría exista para organizar productos
- No te importa si aparece en la página principal
- Es la forma más rápida y simple

### Pasos Detallados

#### Paso 1: Abrir el Archivo de Productos

1. Ve a la carpeta del proyecto
2. Abre el archivo: `src/data/products.json`
3. Ábrelo con cualquier editor de texto (Bloc de notas, Notepad++, VS Code, etc.)

#### Paso 2: Ver la Estructura

Verás una lista de productos que se ve así:

```json
[
    {
        "id": 1,
        "name": "Adaptador de Disco Caddy",
        "description": "Descripción del producto",
        "category": "Adaptadores",
        "price": 25.00,
        "image": "./src/assets/productos/ADAPTADORES/imagen.jpg"
    },
    {
        "id": 2,
        "name": "Mouse Gamer",
        "description": "Descripción del producto",
        "category": "Mouse",
        "price": 45.00,
        "image": "./src/assets/productos/MOUSE/imagen.jpg"
    }
]
```

#### Paso 3: Agregar un Producto con la Nueva Categoría

Busca el último producto de la lista. Después de él, agrega una coma `,` y luego tu nuevo producto.

**Ejemplo:** Si quieres crear la categoría "Auriculares", agrega un producto así:

```json
{
    "id": 100,
    "name": "Auriculares Bluetooth",
    "description": "Auriculares inalámbricos con cancelación de ruido y batería de larga duración",
    "category": "Auriculares",
    "price": 80.00,
    "image": "./src/assets/productos/AURICULARES/auriculares-bluetooth.jpg"
}
```

**Importante:** 
- El campo `"category"` debe tener exactamente el nombre que quieres para la categoría
- Escribe el nombre con la primera letra en mayúscula y el resto en minúsculas (a menos que sea un nombre propio)
- No dejes espacios extra al inicio o final

#### Paso 4: Guardar el Archivo

1. Guarda el archivo `products.json`
2. Cierra el editor

#### Paso 5: Verificar que Funcionó

1. Abre tu navegador
2. Ve a la página de la tienda
3. Recarga la página (presiona F5 o Ctrl+R)
4. La nueva categoría debería aparecer automáticamente en:
   - Los filtros de la tienda (lado izquierdo)
   - La búsqueda (si buscas productos de esa categoría)
   - Los productos relacionados

**¡Listo!** La categoría ya existe y funciona.

---

## 📁 Crear la Carpeta para las Imágenes de la Categoría

### ¿Por Qué Necesitas Esto?

Cada categoría necesita una carpeta donde guardar las imágenes de los productos de esa categoría. Esto ayuda a mantener todo organizado.

### ¿Cuándo Hacer Esto?

Solo necesitas crear la carpeta si:
- Es una categoría completamente nueva que no existe
- O si quieres organizar mejor las imágenes

### Pasos Detallados para Crear la Carpeta

#### Paso 1: Ir a la Carpeta de Productos

1. Abre el explorador de archivos de Windows
2. Navega hasta la carpeta del proyecto
3. Ve a: `src/assets/productos/`

Verás carpetas como estas:
```
src/assets/productos/
├── ADAPTADORES/
├── CABLES/
├── MOUSE/
├── TECLADOS/
└── ...
```

#### Paso 2: Crear la Nueva Carpeta

1. Haz clic derecho en un espacio vacío dentro de la carpeta `productos`
2. Selecciona "Nueva carpeta" o "New Folder"
3. Escribe el nombre de la categoría en **MAYÚSCULAS**

**Ejemplo:** Para la categoría "Auriculares", crea una carpeta llamada:
```
AURICULARES
```

**Reglas Importantes:**
- El nombre debe estar **TODO EN MAYÚSCULAS**
- No uses espacios, usa guiones bajos si es necesario: `CASE_DISCOS`
- El nombre debe coincidir exactamente con el que usarás en los productos

#### Paso 3: Verificar que la Carpeta se Creó

Deberías ver tu nueva carpeta junto a las otras:
```
src/assets/productos/
├── ADAPTADORES/
├── CABLES/
├── MOUSE/
├── AURICULARES/  ← Tu nueva carpeta
└── ...
```

#### Paso 4: Guardar Imágenes en la Carpeta

1. Abre la carpeta que acabas de crear
2. Copia las imágenes de los productos de esa categoría
3. Pégalas dentro de la carpeta

**Ejemplo:** Si tienes imágenes de auriculares, guárdalas en:
```
src/assets/productos/AURICULARES/
├── auriculares-bluetooth.jpg
├── auriculares-gamer.jpg
└── auriculares-inalambricos.jpg
```

### Tabla de Referencia: Nombres de Carpetas

| Si escribes en el producto | La carpeta debe llamarse |
|----------------------------|--------------------------|
| Adaptadores | `ADAPTADORES` |
| Cables | `CABLES` |
| Mouse | `MOUSE` |
| Teclados | `TECLADOS` |
| Auriculares | `AURICULARES` |
| Case Discos | `CASE DISCOS` o `CASE_DISCOS` |
| Kit Limpieza | `KIT LIMPIEZA` o `KIT_LIMPIEZA` |

**Nota:** Si el nombre tiene espacios, puedes usar guiones bajos o dejarlo con espacios, pero debe coincidir exactamente con lo que escribas en el JSON.

---

## 🖼️ Método 2: Mostrar Categoría en la Página Principal

### ¿Qué es Esto?

En la página principal (la primera página que ven los visitantes) hay una sección especial que muestra las categorías con imágenes grandes y bonitas. 

Si quieres que tu categoría aparezca ahí con su propia imagen, debes agregarla manualmente en un archivo de configuración.

### ¿Cuándo Usar Este Método?

Usa este método cuando:
- Quieres que la categoría se vea destacada en la página principal
- Tienes una imagen bonita que representa la categoría
- Quieres que los visitantes la vean de inmediato

### Archivo a Editar

```
src/data/categories-config.json
```

### Pasos Detallados

#### Paso 1: Preparar la Imagen de la Categoría

1. Elige una imagen que represente bien la categoría
   - Debe ser clara y de buena calidad
   - Debe mostrar un producto típico de esa categoría
   - Tamaño recomendado: entre 200KB y 500KB

2. Guarda la imagen en la carpeta de productos de esa categoría

   **Ejemplo:** Si la categoría es "Auriculares":
   ```
   src/assets/productos/AURICULARES/imagen-categoria-auriculares.jpg
   ```

3. Anota el nombre exacto del archivo (incluyendo la extensión .jpg o .png)

#### Paso 2: Abrir el Archivo de Configuración

1. Ve a la carpeta del proyecto
2. Abre el archivo: `src/data/categories-config.json`
3. Ábrelo con un editor de texto

#### Paso 3: Entender la Estructura del Archivo

El archivo se ve así:

```json
{
  "title": "Explora las categorías",
  "buttonText": "Ver más",
  "buttonLink": "tienda.html",
  "categories": [
    {
      "name": "Teclados",
      "image": "./src/assets/productos/TECLADOS/teclado-1x1.jpg",
      "link": "tienda.html?categoria=Teclados"
    },
    {
      "name": "Mouse",
      "image": "./src/assets/productos/MOUSE/logitech rojo-1x1.jpg",
      "link": "tienda.html?categoria=Mouse"
    }
  ]
}
```

**Explicación de cada parte:**
- `"title"` - El título de la sección (no lo cambies)
- `"buttonText"` - Texto del botón (no lo cambies)
- `"buttonLink"` - Link del botón (no lo cambies)
- `"categories"` - Aquí es donde agregas tus categorías

#### Paso 4: Encontrar Dónde Agregar

Busca la sección que dice `"categories": [` 

Verás una lista de categorías entre corchetes `[ ]`. Cada categoría está entre llaves `{ }` y separada por comas `,`.

#### Paso 5: Agregar tu Nueva Categoría

1. Busca la última categoría de la lista
2. Después de la última llave de cierre `}`, agrega una coma `,`
3. Presiona Enter para una nueva línea
4. Copia y pega este formato:

```json
{
  "name": "NOMBRE DE LA CATEGORÍA",
  "image": "./src/assets/productos/CARPETA/nombre-imagen.jpg",
  "link": "tienda.html?categoria=NOMBRE DE LA CATEGORÍA"
}
```

5. Reemplaza cada parte con tu información real

#### Paso 6: Ejemplo Completo

Si quieres agregar la categoría "Auriculares":

**Paso 6.1:** Reemplaza `"NOMBRE DE LA CATEGORÍA"` con "Auriculares"
```json
"name": "Auriculares",
```

**Paso 6.2:** Reemplaza la ruta de la imagen
- Si tu imagen se llama `auriculares-bluetooth.jpg`
- Y está en la carpeta `AURICULARES`
- Escribe: `"./src/assets/productos/AURICULARES/auriculares-bluetooth.jpg"`

```json
"image": "./src/assets/productos/AURICULARES/auriculares-bluetooth.jpg",
```

**Paso 6.3:** Reemplaza el link con el mismo nombre
```json
"link": "tienda.html?categoria=Auriculares"
```

**Resultado final:**
```json
{
  "name": "Auriculares",
  "image": "./src/assets/productos/AURICULARES/auriculares-bluetooth.jpg",
  "link": "tienda.html?categoria=Auriculares"
}
```

#### Paso 7: Cómo Queda el Archivo Completo

Después de agregar tu categoría, el archivo debería verse así:

```json
{
  "title": "Explora las categorías",
  "buttonText": "Ver más",
  "buttonLink": "tienda.html",
  "categories": [
    {
      "name": "Teclados",
      "image": "./src/assets/productos/TECLADOS/teclado-1x1.jpg",
      "link": "tienda.html?categoria=Teclados"
    },
    {
      "name": "Mouse",
      "image": "./src/assets/productos/MOUSE/logitech rojo-1x1.jpg",
      "link": "tienda.html?categoria=Mouse"
    },
    {
      "name": "Auriculares",
      "image": "./src/assets/productos/AURICULARES/auriculares-bluetooth.jpg",
      "link": "tienda.html?categoria=Auriculares"
    }
  ]
}
```

**Observa:**
- Hay una coma `,` después de cada categoría excepto la última
- Cada categoría está entre llaves `{ }`
- Todas las categorías están dentro de corchetes `[ ]`

#### Paso 8: Guardar y Verificar

1. Guarda el archivo `categories-config.json`
2. Cierra el editor
3. Abre tu navegador
4. Ve a la página principal (index.html)
5. Recarga la página (F5 o Ctrl+R)
6. Desplázate hasta la sección "Explora las categorías"
7. Tu nueva categoría debería aparecer con su imagen

---

## ⚠️ Errores Comunes y Cómo Solucionarlos

### Error 1: Nombre de Categoría Inconsistente

**El Problema:**
Si en un producto escribes "Mouse" y en otro producto escribes "mouse" (todo en minúsculas), el sistema pensará que son dos categorías diferentes.

**Por Qué Pasa:**
El sistema distingue entre mayúsculas y minúsculas. "Mouse" y "mouse" son diferentes para él.

**La Solución:**
Siempre usa exactamente el mismo nombre en todos los productos.

**Ejemplos Correctos:**
```json
"category": "Mouse"
"category": "Teclados"
"category": "Auriculares"
```

**Ejemplos Incorrectos:**
```json
"category": "mouse"        ← minúsculas
"category": "MOUSE"        ← todo mayúsculas
"category": "Mouse "       ← espacio al final
"category": " Mouse"       ← espacio al inicio
"category": "M ouse"       ← espacio en medio
```

**Consejo:** Escribe siempre con la primera letra en mayúscula y el resto en minúsculas, a menos que sea un nombre propio.

### Error 2: Carpeta con Nombre Incorrecto

**El Problema:**
Si creas una carpeta llamada `mouse/` (minúsculas) pero en el archivo JSON escribes `MOUSE/` (mayúsculas), la imagen no se encontrará y no se mostrará.

**Por Qué Pasa:**
El sistema busca la carpeta con el nombre exacto que escribes. Si no coincide, no encuentra la imagen.

**La Solución:**
La carpeta debe estar en MAYÚSCULAS y el nombre en el JSON debe coincidir exactamente.

**Ejemplo Correcto:**
- Carpeta creada: `MOUSE/`
- En products.json: `"./src/assets/productos/MOUSE/imagen.jpg"`
- En categories-config.json: `"./src/assets/productos/MOUSE/imagen.jpg"`

**Ejemplo Incorrecto:**
- Carpeta creada: `mouse/` (minúsculas)
- En JSON: `"./src/assets/productos/MOUSE/imagen.jpg"` (mayúsculas)
- **Resultado:** La imagen no se encontrará

**Cómo Verificar:**
1. Ve a la carpeta `src/assets/productos/`
2. Mira el nombre exacto de la carpeta
3. Usa ese mismo nombre exacto en todos los archivos JSON

### Error 3: Falta Coma Entre Categorías

**El Problema:**
Si olvidas poner una coma `,` entre dos categorías en el archivo `categories-config.json`, el archivo no funcionará y la página puede no cargar correctamente.

**Por Qué Pasa:**
En JSON, los elementos de una lista deben estar separados por comas. Sin la coma, el formato es inválido.

**La Solución:**
Siempre agrega una coma después de cada categoría, excepto después de la última.

**Ejemplo Correcto:**
```json
"categories": [
    {
      "name": "Teclados",
      "image": "...",
      "link": "..."
    },    ← Coma aquí
    {
      "name": "Mouse",
      "image": "...",
      "link": "..."
    }     ← Sin coma aquí (es la última)
]
```

**Ejemplo Incorrecto:**
```json
"categories": [
    {
      "name": "Teclados",
      "image": "...",
      "link": "..."
    }     ← Falta la coma
    {
      "name": "Mouse",
      "image": "...",
      "link": "..."
    }
]
```

**Cómo Evitarlo:**
- Siempre copia una categoría existente como plantilla
- Verifica que haya una coma antes de agregar una nueva
- Si es la última categoría, no pongas coma después

### Error 4: Link que No Coincide con el Nombre

**El Problema:**
Si en `categories-config.json` el `"name"` dice "Auriculares" pero el `"link"` dice "auriculares" (minúsculas), cuando alguien haga clic, el filtro no funcionará correctamente.

**Por Qué Pasa:**
El sistema busca productos con el nombre exacto de la categoría. Si el link tiene un nombre diferente, no encontrará los productos.

**La Solución:**
El link debe tener exactamente el mismo nombre que usas en `"name"` y que usas en los productos.

**Ejemplo Correcto:**
```json
{
  "name": "Auriculares",
  "image": "...",
  "link": "tienda.html?categoria=Auriculares"
}
```

Observa que tanto `"name"` como la parte después de `categoria=` tienen el mismo nombre: "Auriculares"

**Ejemplo Incorrecto:**
```json
{
  "name": "Auriculares",
  "image": "...",
  "link": "tienda.html?categoria=auriculares"  ← minúsculas
}
```

**Cómo Verificar:**
1. Mira el nombre en `"name"`
2. Mira la parte después de `categoria=` en `"link"`
3. Deben ser exactamente iguales

---

## 📝 Resumen: Qué Hacer en Cada Situación

### Situación 1: Solo Quieres que la Categoría Exista

**Qué Hacer:**
1. Agrega un producto nuevo en `products.json`
2. En el campo `"category"`, escribe el nombre de la categoría
3. Guarda el archivo
4. Listo

**No necesitas hacer nada más.** La categoría funcionará automáticamente.

### Situación 2: Quieres Mostrarla en la Página Principal

**Qué Hacer:**
1. Crea la carpeta en `src/assets/productos/CATEGORIA/` (en MAYÚSCULAS)
2. Guarda una imagen representativa en esa carpeta
3. Abre `categories-config.json`
4. Agrega la categoría siguiendo el formato
5. Guarda el archivo
6. Recarga la página principal

### Situación 3: Es una Categoría Completamente Nueva

**Qué Hacer (en orden):**
1. Crea la carpeta: `src/assets/productos/NOMBRE_CATEGORIA/`
2. Agrega un producto con esa categoría en `products.json`
3. (Opcional) Agrega la categoría en `categories-config.json` para mostrarla en la página principal
4. Guarda todos los archivos
5. Recarga las páginas

---

## ✅ Checklist Completo Antes de Guardar

Revisa cada punto antes de guardar cualquier archivo:

### Para products.json:
- [ ] El nombre de la categoría está escrito correctamente
- [ ] No hay espacios extra al inicio o final del nombre
- [ ] La primera letra está en mayúscula (a menos que sea nombre propio)
- [ ] La ruta de la imagen apunta a la carpeta correcta
- [ ] El nombre de la carpeta en la ruta está en MAYÚSCULAS

### Para categories-config.json:
- [ ] El nombre en `"name"` coincide exactamente con el usado en productos
- [ ] El link en `"link"` tiene el mismo nombre que `"name"`
- [ ] La ruta de la imagen es correcta
- [ ] Hay una coma después de cada categoría (excepto la última)
- [ ] Todas las comillas están cerradas correctamente
- [ ] No hay comas de más al final

### Para la Carpeta:
- [ ] La carpeta existe en `src/assets/productos/`
- [ ] El nombre de la carpeta está en MAYÚSCULAS
- [ ] El nombre coincide exactamente con el usado en los JSON
- [ ] Las imágenes están guardadas dentro de la carpeta

---

## 📋 Categorías que Ya Existen

Puedes usar estas categorías directamente sin crear nada nuevo:

- **Adaptadores** - Para adaptadores y conversores
- **Cables** - Para todo tipo de cables
- **Case Discos** - Para carcasas y adaptadores de discos
- **Kit Limpieza** - Para kits de limpieza de equipos
- **Mouse** - Para mouse y ratones
- **Protectores** - Para protectores de pantalla y teclado
- **Teclados** - Para teclados
- **Tintas** - Para tintas de impresora
- **USB** - Para memorias USB

**Para usar estas:** Simplemente escribe exactamente el mismo nombre en el campo `"category"` cuando agregues un producto.

---

## 💡 Consejos Importantes

### 1. Usa Nombres Claros y Descriptivos

**Buenos nombres:**
- "Auriculares"
- "Monitores"
- "Webcams"
- "Baterías"

**Nombres a evitar:**
- "Audio" (muy genérico)
- "Cosas" (no descriptivo)
- "Cat1" (no claro)

### 2. Mantén Consistencia

Una vez que elijas un nombre para una categoría, úsalo siempre igual:
- Misma capitalización
- Mismos espacios
- Misma ortografía

### 3. Organiza las Imágenes

Cada categoría debe tener su propia carpeta. Esto ayuda a:
- Encontrar imágenes rápidamente
- Mantener todo organizado
- Evitar confusiones

### 4. Elige Buenas Imágenes para la Página Principal

La imagen que uses en `categories-config.json` debe:
- Ser clara y de buena calidad
- Representar bien la categoría
- Ser atractiva visualmente
- Tener un tamaño razonable (200KB - 500KB)

---

## 🔍 Cómo Verificar que Todo Funcionó

### Verificación 1: La Categoría Aparece en los Filtros

1. Ve a la página de la tienda (`tienda.html`)
2. Mira el panel izquierdo donde están los filtros
3. Busca tu nueva categoría en la lista
4. Si aparece, ¡funcionó!

### Verificación 2: Los Productos se Filtran Correctamente

1. En la página de la tienda, marca el checkbox de tu categoría
2. Los productos deberían filtrarse y mostrar solo los de esa categoría
3. Si funciona, ¡está correcto!

### Verificación 3: La Categoría Aparece en la Página Principal

1. Ve a la página principal (`index.html`)
2. Desplázate hasta la sección "Explora las categorías"
3. Busca tu categoría con su imagen
4. Si aparece, ¡perfecto!

### Verificación 4: La Búsqueda Funciona

1. En cualquier página, usa el buscador
2. Escribe el nombre de un producto de tu nueva categoría
3. El producto debería aparecer en los resultados
4. Si aparece, todo está bien

---

## 🆘 Si Algo No Funciona

### La Categoría No Aparece en los Filtros

**Posibles causas:**
1. No has agregado ningún producto con esa categoría
2. El nombre tiene un error de tipeo
3. Hay espacios extra en el nombre

**Solución:**
1. Verifica que hayas agregado al menos un producto con esa categoría
2. Revisa el nombre exacto en `products.json`
3. Asegúrate de que no haya espacios extra

### La Imagen No Se Muestra

**Posibles causas:**
1. La ruta de la imagen está incorrecta
2. El nombre de la carpeta no coincide
3. La imagen no existe en esa ubicación

**Solución:**
1. Verifica la ruta completa en el JSON
2. Confirma que la carpeta existe y tiene el nombre correcto
3. Verifica que la imagen esté realmente en esa carpeta

### La Página No Carga

**Posibles causas:**
1. Error de sintaxis en el JSON (falta coma, comilla, etc.)
2. El formato del archivo está roto

**Solución:**
1. Abre la consola del navegador (F12)
2. Busca errores en rojo
3. Revisa el archivo JSON línea por línea
4. Verifica todas las comas y comillas

---

## 📚 Resumen Final

**Para agregar una categoría nueva:**

1. **Forma Simple:** Agrega un producto con esa categoría → Se crea automáticamente
2. **Forma Completa:** Crea carpeta + agrega producto + agrega en categories-config.json

**Reglas de oro:**
- Nombres consistentes en todos lados
- Carpetas en MAYÚSCULAS
- Comas entre elementos en JSON
- Links que coincidan con nombres

**Archivos que puedes editar:**
- `src/data/products.json` - Para agregar productos con categorías
- `src/data/categories-config.json` - Para mostrar categorías en página principal
- `src/assets/productos/` - Para crear carpetas de imágenes

---

**Última Actualización:** 2025
