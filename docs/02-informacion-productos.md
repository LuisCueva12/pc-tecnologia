# 📦 Cómo Agregar y Gestionar Productos

## 🎯 Introducción

Esta guía te enseñará paso a paso cómo agregar productos al catálogo. No necesitas saber programar, solo seguir las instrucciones.

---

## 📋 ¿Qué Necesitas Saber?

### Archivo Principal
Todos los productos se guardan en un archivo llamado `products.json` que está en:
```
src/data/products.json
```

### Información de Cada Producto
Cada producto necesita 6 datos:
1. **ID** - Un número único (1, 2, 3, 4...)
2. **Nombre** - El nombre del producto
3. **Descripción** - Una explicación del producto
4. **Categoría** - A qué tipo pertenece
5. **Precio** - Cuánto cuesta en soles
6. **Imagen** - La foto del producto

---

## 📝 Paso a Paso: Agregar un Producto Nuevo

### Paso 1: Preparar la Imagen del Producto

1. Busca la foto del producto en tu computadora
2. Asegúrate que la imagen sea clara y de buena calidad
3. El nombre del archivo debe ser descriptivo, por ejemplo:
   - `mouse-gamer-rojo.jpg`
   - `cable-usb-tipo-c.jpg`
   - `teclado-mecanico.jpg`

### Paso 2: Guardar la Imagen en la Carpeta Correcta

Las imágenes se organizan por categorías. Busca la carpeta de la categoría de tu producto:

```
src/assets/productos/
├── ADAPTADORES/
├── CABLES/
├── CASE DISCOS/
├── KIT LIMPIEZA/
├── MOUSE/
├── PROTECTORES/
├── TECLADOS/
├── TINTAS/
└── USB/
```

**Ejemplo:** Si tu producto es un mouse, guárdalo en la carpeta `MOUSE/`

### Paso 3: Abrir el Archivo products.json

1. Abre el archivo `src/data/products.json` con un editor de texto
2. Verás una lista de productos que se ve así:

```json
[
    {
        "id": 1,
        "name": "Adaptador de Disco Caddy",
        "description": "Dale una segunda vida a tu laptop...",
        "category": "Adaptadores",
        "price": 25.00,
        "image": "./src/assets/productos/ADAPTADORES/ADAPTADOR DE DISCO CADDY-1x1.jpg"
    }
]
```

### Paso 4: Agregar el Nuevo Producto

1. Busca el último producto de la lista
2. Después del último producto, agrega una coma `,`
3. Agrega el nuevo producto siguiendo este formato:

```json
{
    "id": 100,
    "name": "Nombre del Producto",
    "description": "Descripción del producto",
    "category": "Categoría",
    "price": 30.00,
    "image": "./src/assets/productos/CATEGORIA/nombre-imagen.jpg"
}
```

### Paso 5: Llenar los Datos

Reemplaza cada parte con la información real de tu producto:

**ID:** Usa un número que no se haya usado antes. Si el último producto tiene ID 50, usa 51.

**Nombre:** Escribe el nombre exacto del producto
```json
"name": "Mouse Gamer RGB"
```

**Descripción:** Explica qué es y para qué sirve el producto
```json
"description": "Mouse gamer con iluminación RGB, perfecto para juegos y trabajo"
```

**Categoría:** Elige una de estas categorías:
- Adaptadores
- Cables
- Case Discos
- Kit Limpieza
- Mouse
- Protectores
- Teclados
- Tintas
- USB

```json
"category": "Mouse"
```

**Precio:** Escribe el precio en números con punto decimal
```json
"price": 45.50
```

**Imagen:** Escribe la ruta completa desde la carpeta productos
```json
"image": "./src/assets/productos/MOUSE/mouse-gamer-rgb.jpg"
```

### Paso 6: Ejemplo Completo

Aquí tienes un ejemplo completo de cómo se ve un producto agregado:

```json
{
    "id": 51,
    "name": "Mouse Gamer RGB",
    "description": "Mouse gamer con iluminación RGB, perfecto para juegos y trabajo profesional. Sensor óptico de alta precisión.",
    "category": "Mouse",
    "price": 45.50,
    "image": "./src/assets/productos/MOUSE/mouse-gamer-rgb.jpg"
}
```

### Paso 7: Guardar y Verificar

1. Guarda el archivo `products.json`
2. Recarga la página en tu navegador
3. El producto debería aparecer automáticamente en:
   - El catálogo completo
   - La búsqueda
   - Los filtros por categoría

---

## ⚠️ Errores Comunes y Cómo Evitarlos

### Error 1: Falta una Coma
**Problema:** Si olvidas la coma entre productos, el archivo no funcionará.

**Solución:** Siempre agrega una coma `,` después de cada producto, excepto el último.

**Correcto:**
```json
{
    "id": 1,
    "name": "Producto 1"
},
{
    "id": 2,
    "name": "Producto 2"
}
```

**Incorrecto:**
```json
{
    "id": 1,
    "name": "Producto 1"
}
{
    "id": 2,
    "name": "Producto 2"
}
```

### Error 2: ID Duplicado
**Problema:** Si usas el mismo ID dos veces, puede causar problemas.

**Solución:** Siempre usa un número diferente y más alto que el último producto.

### Error 3: Ruta de Imagen Incorrecta
**Problema:** Si la ruta de la imagen está mal, no se mostrará la foto.

**Solución:** Verifica que:
- La ruta empiece con `./src/assets/productos/`
- El nombre de la carpeta coincida exactamente (mayúsculas y minúsculas)
- El nombre del archivo sea exactamente igual al que guardaste

**Ejemplo correcto:**
```json
"image": "./src/assets/productos/MOUSE/mouse-gamer.jpg"
```

**Ejemplo incorrecto:**
```json
"image": "./src/assets/productos/mouse/mouse-gamer.jpg"
```
(La carpeta debe ser `MOUSE` en mayúsculas)

### Error 4: Comillas Faltantes
**Problema:** Todos los textos deben ir entre comillas.

**Solución:** Siempre usa comillas dobles `"` alrededor de los textos.

**Correcto:**
```json
"name": "Mouse Gamer"
```

**Incorrecto:**
```json
name: "Mouse Gamer"
```

---

## 📸 Guía de Imágenes

### Dónde Guardar las Imágenes

Las imágenes se organizan por categoría. Cada categoría tiene su propia carpeta:

| Categoría | Carpeta |
|-----------|---------|
| Adaptadores | `ADAPTADORES/` |
| Cables | `CABLES/` |
| Case Discos | `CASE DISCOS/` |
| Kit Limpieza | `KIT LIMPIEZA/` |
| Mouse | `MOUSE/` |
| Protectores | `PROTECTORES/` |
| Teclados | `TECLADOS/` |
| Tintas | `TINTAS/` |
| USB | `USB/` |

### Formato de Nombres de Imágenes

**Recomendado:**
- Usa nombres descriptivos
- Evita espacios, usa guiones o guiones bajos
- Usa letras minúsculas
- Mantén la extensión `.jpg` o `.png`

**Buenos nombres:**
- `mouse-gamer-rgb.jpg`
- `cable-usb-tipo-c.jpg`
- `teclado-mecanico.jpg`

**Nombres a evitar:**
- `IMG_1234.jpg` (no es descriptivo)
- `Mouse Gamer.jpg` (tiene espacios)
- `MOUSE_GAMER.JPG` (mejor en minúsculas)

### Tamaño de Imágenes

- **Recomendado:** Menos de 500 KB por imagen
- **Formato:** JPG o PNG
- **Calidad:** Buena calidad pero optimizada para web

---

## 🔍 Cómo Editar un Producto Existente

### Cambiar el Precio

1. Abre `products.json`
2. Busca el producto por su nombre o ID
3. Cambia el número en `"price"`
4. Guarda el archivo
5. Recarga la página

**Ejemplo:**
Cambiar el precio de 25.00 a 30.00:
```json
"price": 30.00
```

### Cambiar la Descripción

1. Busca el producto
2. Cambia el texto en `"description"`
3. Guarda y recarga

### Cambiar la Categoría

1. Busca el producto
2. Cambia el texto en `"category"`
3. Asegúrate de usar una categoría válida
4. Guarda y recarga

---

## 🗑️ Cómo Eliminar un Producto

1. Abre `products.json`
2. Busca el producto que quieres eliminar
3. Elimina todo el bloque del producto, incluyendo las llaves `{}`
4. Si no es el último producto, elimina también la coma que está antes
5. Guarda el archivo
6. Recarga la página

**Ejemplo:**

Antes (eliminar el producto 2):
```json
{
    "id": 1,
    "name": "Producto 1"
},
{
    "id": 2,
    "name": "Producto 2"
},
{
    "id": 3,
    "name": "Producto 3"
}
```

Después:
```json
{
    "id": 1,
    "name": "Producto 1"
},
{
    "id": 3,
    "name": "Producto 3"
}
```

---

## ✅ Checklist Antes de Guardar

Antes de guardar el archivo, verifica:

- [ ] El ID es único y no está duplicado
- [ ] Todos los textos están entre comillas dobles
- [ ] Hay una coma después de cada producto (excepto el último)
- [ ] La categoría es una de las válidas
- [ ] El precio es un número con punto decimal
- [ ] La ruta de la imagen es correcta
- [ ] La imagen existe en la carpeta correcta
- [ ] No hay errores de tipeo en los nombres de carpetas

---

## 📞 ¿Necesitas Ayuda?

Si algo no funciona después de agregar un producto:

1. **Verifica la sintaxis:** Asegúrate de que todas las comas y comillas estén correctas
2. **Revisa la consola del navegador:** Presiona F12 y busca errores en rojo
3. **Verifica la ruta de la imagen:** Debe coincidir exactamente con donde guardaste la imagen
4. **Comprueba el ID:** No debe estar duplicado

---

## 📚 Resumen Rápido

**Para agregar un producto:**

1. Guarda la imagen en la carpeta de su categoría
2. Abre `src/data/products.json`
3. Copia el formato de un producto existente
4. Cambia los datos por los de tu producto
5. Guarda el archivo
6. Recarga la página

**Formato básico:**
```json
{
    "id": NÚMERO,
    "name": "NOMBRE",
    "description": "DESCRIPCIÓN",
    "category": "CATEGORÍA",
    "price": PRECIO,
    "image": "./src/assets/productos/CATEGORIA/imagen.jpg"
}
```

---

**Última Actualización:** 2025
