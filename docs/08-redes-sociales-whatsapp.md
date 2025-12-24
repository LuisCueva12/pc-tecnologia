# 📱 Cómo Configurar Redes Sociales y WhatsApp

## 🎯 Introducción

El componente de Redes Sociales y WhatsApp permite configurar los enlaces a tus redes sociales (Facebook, Instagram, TikTok, etc.) que aparecen en el footer, y también configurar los mensajes de WhatsApp que se usan en toda la tienda. Esta guía te enseñará cómo configurarlo paso a paso.

---

## 📋 ¿Qué es Este Componente?

Este componente configura dos cosas importantes:

1. **Redes Sociales** - Los iconos que aparecen en el footer de todas las páginas
2. **WhatsApp** - El número de teléfono y los mensajes que se usan en los botones de WhatsApp

---

## 📁 Archivo de Configuración

### Ubicación

```
src/data/social-config.json
```

### Estructura Básica

El archivo contiene:
- Configuración de WhatsApp (número y mensajes)
- Lista de redes sociales (iconos, links y colores)

---

## 📞 Parte 1: Configurar WhatsApp

### Estructura

```json
{
  "whatsapp": {
    "phoneNumber": "51966963210",
    "messages": {
      "general": "Hola, quiero información sobre sus productos",
      "productInquiry": "Hola, estoy interesado en el producto",
      "checkout": "Hola, quiero realizar el siguiente pedido"
    }
  }
}
```

### Explicación de Campos

#### `"phoneNumber"` - Número de Teléfono
- El número de WhatsApp (sin espacios, guiones o paréntesis)
- Debe incluir el código de país
- Formato: código de país + número (sin el + inicial)
- Ejemplo para Perú: `"51966963210"` (51 = código de Perú, 966963210 = número)

**Cómo obtener tu número:**
- Si tu número es: +51 966 963 210
- Escríbelo como: `"51966963210"` (sin espacios, sin +, sin guiones)

#### `"messages"` - Mensajes de WhatsApp

##### `"general"` - Mensaje General
- El mensaje que aparece cuando alguien hace clic en el botón flotante de WhatsApp
- Se usa en la página principal y páginas generales
- Ejemplo: `"Hola, quiero información sobre sus productos"`

##### `"productInquiry"` - Mensaje de Consulta de Producto
- El mensaje base cuando consultan sobre un producto específico
- Se completa automáticamente con el nombre del producto
- Ejemplo: `"Hola, estoy interesado en el producto"` → Se convierte en "Hola, estoy interesado en el producto Mouse Gamer..."

##### `"checkout"` - Mensaje de Pedido
- El mensaje base cuando envían el carrito por WhatsApp
- Se completa automáticamente con los productos del carrito
- Ejemplo: `"Hola, quiero realizar el siguiente pedido"` → Se convierte en un mensaje con la lista de productos

### Ejemplos de Configuración de WhatsApp

**Ejemplo 1: Configuración Básica**
```json
"whatsapp": {
  "phoneNumber": "51966963210",
  "messages": {
    "general": "Hola, quiero información sobre sus productos",
    "productInquiry": "Hola, estoy interesado en el producto",
    "checkout": "Hola, quiero realizar el siguiente pedido"
  }
}
```

**Ejemplo 2: Mensajes Personalizados**
```json
"whatsapp": {
  "phoneNumber": "51987654321",
  "messages": {
    "general": "¡Hola! Me gustaría conocer más sobre sus productos y servicios",
    "productInquiry": "Buenos días, tengo interés en adquirir",
    "checkout": "Hola, deseo realizar una compra con los siguientes productos"
  }
}
```

### Consejos para los Mensajes

1. **Cortos y Claros:** Los mensajes deben ser directos
2. **Profesionales pero Amigables:** Usa un tono profesional pero cercano
3. **En Español:** Asegúrate de que estén en el idioma correcto
4. **Personalizables:** Los mensajes se completan automáticamente, así que solo escribe la parte inicial

---

## 📱 Parte 2: Configurar Redes Sociales

### Estructura de una Red Social

```json
{
  "name": "Facebook",
  "icon": "M24 12.073c0-6.627...",
  "url": "https://www.facebook.com/tu-pagina",
  "color": "hover:text-blue-600"
}
```

### Explicación de Cada Campo

#### `"name"` - Nombre de la Red Social
- El nombre de la red social
- Se usa para accesibilidad (lectores de pantalla)
- Ejemplo: `"Facebook"`, `"Instagram"`, `"TikTok"`, `"Twitter"`, `"YouTube"`

#### `"icon"` - Icono SVG
- El código SVG del icono de la red social
- Es un código largo que define la forma del icono
- **No necesitas cambiarlo** - Los iconos ya están incluidos para las redes más comunes

#### `"url"` - Link de la Red Social
- La URL completa de tu perfil o página
- Debe incluir `https://` o `http://`
- Ejemplo: `"https://www.facebook.com/tu-pagina"`

#### `"color"` - Color al Pasar el Mouse
- El color que aparece cuando pasas el mouse sobre el icono
- Usa clases de Tailwind CSS
- Ejemplos:
  - `"hover:text-blue-600"` - Azul (Facebook)
  - `"hover:text-pink-600"` - Rosa (Instagram)
  - `"hover:text-black"` - Negro (TikTok)
  - `"hover:text-red-600"` - Rojo (YouTube)

### Redes Sociales Pre-configuradas

El archivo ya incluye iconos para estas redes:

1. **Facebook**
   - Color: `"hover:text-blue-600"`
   - Icono: Ya incluido

2. **Instagram**
   - Color: `"hover:text-pink-600"`
   - Icono: Ya incluido

3. **TikTok**
   - Color: `"hover:text-black"`
   - Icono: Ya incluido

### Cómo Agregar una Red Social

#### Paso 1: Obtener el Icono SVG

Para redes que no están pre-configuradas, necesitas el código SVG del icono. Puedes obtenerlo de:
- [Heroicons](https://heroicons.com/)
- [Simple Icons](https://simpleicons.org/)
- [Font Awesome](https://fontawesome.com/)

**Ejemplo para Twitter/X:**
```json
{
  "name": "Twitter",
  "icon": "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  "url": "https://twitter.com/tu-cuenta",
  "color": "hover:text-blue-400"
}
```

#### Paso 2: Agregar al Archivo

1. Abre `src/data/social-config.json`
2. Busca la lista `"socialMedia"`
3. Agrega una coma después de la última red social
4. Agrega tu nueva red social

### Ejemplo Completo de Redes Sociales

```json
"socialMedia": [
  {
    "name": "Facebook",
    "icon": "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
    "url": "https://www.facebook.com/tu-pagina",
    "color": "hover:text-blue-600"
  },
  {
    "name": "Instagram",
    "icon": "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
    "url": "https://www.instagram.com/tu-cuenta",
    "color": "hover:text-pink-600"
  },
  {
    "name": "TikTok",
    "icon": "M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z",
    "url": "https://www.tiktok.com/@tu-cuenta",
    "color": "hover:text-black"
  }
]
```

---

## 📝 Paso 3: Archivo Completo de Ejemplo

### Estructura Completa

```json
{
  "whatsapp": {
    "phoneNumber": "51966963210",
    "messages": {
      "general": "Hola, quiero información sobre sus productos",
      "productInquiry": "Hola, estoy interesado en el producto",
      "checkout": "Hola, quiero realizar el siguiente pedido"
    }
  },
  "socialMedia": [
    {
      "name": "Facebook",
      "icon": "...",
      "url": "https://www.facebook.com/tu-pagina",
      "color": "hover:text-blue-600"
    }
  ]
}
```

### Ejemplo Real Completo

```json
{
  "whatsapp": {
    "phoneNumber": "51966963210",
    "messages": {
      "general": "Hola, quiero información sobre sus productos",
      "productInquiry": "Hola, estoy interesado en el producto",
      "checkout": "Hola, quiero realizar el siguiente pedido"
    }
  },
  "socialMedia": [
    {
      "name": "Facebook",
      "icon": "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
      "url": "https://www.facebook.com/tu-pagina",
      "color": "hover:text-blue-600"
    },
    {
      "name": "Instagram",
      "icon": "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
      "url": "https://www.instagram.com/tu-cuenta",
      "color": "hover:text-pink-600"
    },
    {
      "name": "TikTok",
      "icon": "M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z",
      "url": "https://www.tiktok.com/@tu-cuenta",
      "color": "hover:text-black"
    }
  ]
}
```

---

## 🎨 Paso 4: Ejemplo Paso a Paso

Vamos a configurar todo desde cero:

### Situación: Quieres configurar WhatsApp y agregar tus redes sociales

#### Paso 4.1: Configurar WhatsApp

1. **Obtén tu número de WhatsApp:**
   - Si tu número es: +51 966 963 210
   - Escríbelo como: `"51966963210"`

2. **Configura los mensajes:**
```json
"whatsapp": {
  "phoneNumber": "51966963210",
  "messages": {
    "general": "Hola, quiero información sobre sus productos",
    "productInquiry": "Hola, estoy interesado en el producto",
    "checkout": "Hola, quiero realizar el siguiente pedido"
  }
}
```

#### Paso 4.2: Configurar Facebook

1. **Obtén la URL de tu página de Facebook:**
   - Ejemplo: `https://www.facebook.com/mi-empresa`

2. **Agrega la configuración:**
```json
{
  "name": "Facebook",
  "icon": "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
  "url": "https://www.facebook.com/mi-empresa",
  "color": "hover:text-blue-600"
}
```

#### Paso 4.3: Configurar Instagram

1. **Obtén la URL de tu cuenta de Instagram:**
   - Ejemplo: `https://www.instagram.com/mi_cuenta`

2. **Agrega la configuración:**
```json
{
  "name": "Instagram",
  "icon": "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
  "url": "https://www.instagram.com/mi_cuenta",
  "color": "hover:text-pink-600"
}
```

#### Paso 4.4: Guardar y Verificar

1. Abre `src/data/social-config.json`
2. Reemplaza todo con tu configuración
3. Guarda el archivo
4. Recarga cualquier página
5. Verifica que:
   - Los iconos aparezcan en el footer
   - Los links funcionen correctamente
   - Los botones de WhatsApp usen tu número

---

## ⚠️ Errores Comunes y Soluciones

### Error 1: Número de WhatsApp Incorrecto

**Problema:** Los botones de WhatsApp no funcionan o llevan a un número incorrecto.

**Causas:**
1. El número tiene espacios, guiones o paréntesis
2. Falta el código de país
3. Tiene el símbolo + al inicio

**Solución:** El número debe estar en formato: código de país + número (sin espacios, sin +, sin guiones)

**Correcto:**
```json
"phoneNumber": "51966963210"
```

**Incorrecto:**
```json
"phoneNumber": "+51 966 963 210"  ← Tiene + y espacios
"phoneNumber": "966963210"        ← Falta código de país
"phoneNumber": "51-966-963-210"  ← Tiene guiones
```

### Error 2: Link de Red Social Incorrecto

**Problema:** El link de una red social no funciona.

**Causas:**
1. Falta `https://` o `http://`
2. La URL está mal escrita
3. El link no existe

**Solución:** Verifica que el link sea correcto y completo.

**Correcto:**
```json
"url": "https://www.facebook.com/tu-pagina"
"url": "https://www.instagram.com/tu_cuenta"
"url": "https://www.tiktok.com/@tu-cuenta"
```

**Incorrecto:**
```json
"url": "www.facebook.com/tu-pagina"      ← Falta https://
"url": "facebook.com/tu-pagina"          ← Falta www y https://
"url": "https://facebook.com/tu-pagina"  ← Falta www
```

### Error 3: Falta Coma Entre Redes Sociales

**Problema:** El archivo no funciona y aparece error.

**Solución:** Siempre agrega una coma después de cada red social, excepto la última.

**Correcto:**
```json
"socialMedia": [
  {
    "name": "Facebook",
    ...
  },    ← Coma aquí
  {
    "name": "Instagram",
    ...
  }     ← Sin coma aquí (es la última)
]
```

**Incorrecto:**
```json
"socialMedia": [
  {
    "name": "Facebook",
    ...
  }     ← Falta la coma
  {
    "name": "Instagram",
    ...
  }
]
```

### Error 4: Color Incorrecto

**Problema:** El color al pasar el mouse no funciona o no se ve bien.

**Solución:** Usa clases de Tailwind CSS válidas.

**Correcto:**
```json
"color": "hover:text-blue-600"
"color": "hover:text-pink-600"
"color": "hover:text-black"
```

**Incorrecto:**
```json
"color": "blue"                    ← No es una clase de Tailwind
"color": "text-blue"              ← Falta hover: y el número
"color": "hover:blue-600"          ← Falta text-
```

### Error 5: Icono SVG Incorrecto

**Problema:** El icono no se muestra o se ve mal.

**Solución:** 
- No modifiques los iconos pre-configurados
- Si agregas una nueva red, asegúrate de que el código SVG sea válido
- El código debe estar entre comillas y ser completo

---

## ✅ Checklist Antes de Guardar

Revisa cada punto:

### WhatsApp:
- [ ] El número de teléfono está correcto (sin espacios, sin +, sin guiones)
- [ ] Incluye el código de país
- [ ] El mensaje general está configurado
- [ ] El mensaje de consulta de producto está configurado
- [ ] El mensaje de pedido está configurado

### Redes Sociales:
- [ ] Cada red social tiene un nombre
- [ ] Cada red social tiene un icono (no modificar los pre-configurados)
- [ ] Cada red social tiene una URL completa (con https://)
- [ ] Cada red social tiene un color (clase de Tailwind)
- [ ] Hay una coma después de cada red social (excepto la última)
- [ ] Los links son correctos y funcionan

### Archivo:
- [ ] Todas las comas están correctas
- [ ] Todas las llaves `{ }` están cerradas
- [ ] Todos los corchetes `[ ]` están cerrados
- [ ] Todas las comillas son dobles `"`
- [ ] El formato JSON es válido

---

## 💡 Consejos Profesionales

### Para WhatsApp:

1. **Número Verificado:**
   - Asegúrate de usar un número de WhatsApp Business si es posible
   - Verifica que el número esté activo y funcione

2. **Mensajes Efectivos:**
   - Sé claro y directo
   - Incluye información útil
   - Mantén un tono profesional pero amigable

3. **Respuesta Rápida:**
   - Configura respuestas automáticas si es posible
   - Responde a los mensajes lo más rápido posible

### Para Redes Sociales:

1. **Consistencia:**
   - Usa los mismos nombres de usuario en todas las redes
   - Mantén una identidad visual consistente

2. **Actualización:**
   - Mantén tus perfiles actualizados
   - Publica contenido regularmente

3. **Relevancia:**
   - Solo agrega redes sociales que realmente uses
   - No agregues redes que no mantienes activas

4. **Colores:**
   - Usa colores que representen bien cada red social
   - Facebook: Azul (`hover:text-blue-600`)
   - Instagram: Rosa (`hover:text-pink-600`)
   - TikTok: Negro (`hover:text-black`)
   - Twitter: Azul claro (`hover:text-blue-400`)
   - YouTube: Rojo (`hover:text-red-600`)

---

## 🔍 Cómo Verificar que Funcionó

### Verificación de WhatsApp:

1. **Abre cualquier página** de la tienda
2. **Haz clic en el botón flotante de WhatsApp** (esquina inferior derecha)
3. **Debería abrir WhatsApp** con tu número y el mensaje configurado
4. **Haz clic en un botón de WhatsApp** en una tarjeta de producto
5. **Debería abrir WhatsApp** con el mensaje de consulta del producto

### Verificación de Redes Sociales:

1. **Desplázate hasta el footer** de cualquier página
2. **Los iconos de redes sociales deberían aparecer**
3. **Haz clic en cada icono:**
   - Debería abrir la red social en una nueva pestaña
   - Debería llevarte a tu perfil o página
4. **Pasa el mouse sobre cada icono:**
   - Debería cambiar de color según la configuración

### Verificación Técnica:

1. **Abre la consola del navegador** (presiona F12)
2. **Busca errores en rojo**
3. **Si hay errores, revisa:**
   - El formato del JSON
   - Las URLs de las redes sociales
   - El número de WhatsApp

---

## 🆘 Solución de Problemas

### Los Iconos No Aparecen en el Footer:

1. Verifica que el archivo `social-config.json` existe
2. Revisa que el formato JSON sea correcto
3. Abre la consola del navegador (F12) y busca errores
4. Verifica que el archivo esté guardado correctamente
5. Asegúrate de que haya al menos una red social en la lista

### Los Links No Funcionan:

1. Verifica que las URLs sean correctas
2. Prueba los links directamente en el navegador
3. Asegúrate de que incluyan `https://` o `http://`
4. Verifica que los perfiles/páginas existan

### WhatsApp No Funciona:

1. Verifica que el número esté en el formato correcto
2. Prueba el número directamente en WhatsApp
3. Asegúrate de que el número esté activo
4. Revisa que no tenga espacios, guiones o el símbolo +

### Error de Formato JSON:

1. Usa un validador JSON online para verificar el formato
2. Revisa cada coma, llave y corchete
3. Asegúrate de que todas las comillas sean dobles
4. Verifica que no haya comas de más al final

---

## 📚 Resumen Final

**Archivo de Configuración:**
- `src/data/social-config.json` - Contiene toda la configuración

**Estructura:**
- Configuración de WhatsApp (número y mensajes)
- Lista de redes sociales (iconos, links y colores)

**Formato de Número de WhatsApp:**
- Código de país + número (sin espacios, sin +, sin guiones)
- Ejemplo: `"51966963210"`

**Formato de Red Social:**
```json
{
  "name": "Nombre",
  "icon": "código SVG",
  "url": "https://...",
  "color": "hover:text-color-600"
}
```

**Reglas de Oro:**
- Número de WhatsApp sin espacios ni símbolos
- URLs completas con `https://`
- Coma después de cada red social (excepto la última)
- No modificar los iconos SVG pre-configurados
- Colores usando clases de Tailwind CSS

---

**Última Actualización:** 2025

