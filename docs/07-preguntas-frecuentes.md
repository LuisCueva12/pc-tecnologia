# ❓ Cómo Llenar las Preguntas Frecuentes (FAQ)

## 🎯 Introducción

Las Preguntas Frecuentes (FAQ) son una sección importante que ayuda a los visitantes a encontrar respuestas rápidas a sus dudas más comunes. Esta guía te enseñará cómo agregar y configurar preguntas y respuestas paso a paso.

---

## 📋 ¿Qué es el Componente FAQ?

Es una sección interactiva que muestra:
- **Título de la sección** (ej: "Preguntas Frecuentes")
- **Lista de preguntas** con sus respuestas
- **Acordeón interactivo** - Las preguntas se pueden expandir y contraer al hacer clic

Esta sección ayuda a:
- Reducir consultas repetitivas
- Mejorar la experiencia del usuario
- Proporcionar información importante de manera organizada

---

## 📁 Archivo de Configuración

### Ubicación

```
src/data/faq-config.json
```

### Estructura Básica

El archivo contiene:
- Título de la sección
- Lista de preguntas con sus respuestas

---

## ✍️ Paso 1: Configurar Título y Subtítulo

### Estructura

```json
{
  "title": "Preguntas Frecuentes",
  "subtitle": "Resolvemos las dudas más comunes"
}
```

### Explicación de Campos

#### `"title"` - Título de la Sección
- El título grande que aparece arriba de todas las preguntas
- Puede ser cualquier texto que desees
- Ejemplo: `"Preguntas Frecuentes"`, `"¿Tienes dudas?"`, `"Ayuda y Soporte"`

#### `"subtitle"` - Subtítulo
- Texto descriptivo que aparece debajo del título
- Explica qué ofrece la sección
- Ejemplo: `"Resolvemos las dudas más comunes sobre nuestros productos y servicios"`

### Ejemplos

**Ejemplo 1:**
```json
"title": "Preguntas Frecuentes",
"subtitle": "Resolvemos las dudas más comunes sobre nuestros productos y servicios"
```

**Ejemplo 2:**
```json
"title": "¿Tienes Preguntas?",
"subtitle": "Encuentra respuestas rápidas a tus consultas"
```

**Ejemplo 3:**
```json
"title": "Ayuda y Soporte",
"subtitle": "Estamos aquí para ayudarte con cualquier duda"
```

### Consejos

1. **Título:** Claro y directo, máximo 3-4 palabras
2. **Subtítulo:** Descriptivo, máximo 15-20 palabras
3. **Atractivo:** Ambos deben invitar a leer las preguntas

---

## ❓ Paso 2: Agregar Preguntas y Respuestas

### Estructura de una Pregunta

```json
{
  "question": "¿Cuál es tu pregunta?",
  "answer": "Esta es la respuesta a la pregunta."
}
```

### Explicación de Cada Campo

#### `"question"` - La Pregunta
- El texto de la pregunta que aparece en el acordeón
- Debe ser clara y directa
- Ejemplo: `"¿Cuánto tiempo tarda el envío?"`

#### `"answer"` - La Respuesta
- El texto de la respuesta que se muestra al expandir
- Puede ser un párrafo largo o varios párrafos
- Ejemplo: `"El envío tarda entre 3 a 5 días hábiles dependiendo de tu ubicación."`

### Estructura de Múltiples Preguntas

```json
{
  "title": "Preguntas Frecuentes",
  "questions": [
    {
      "question": "Pregunta 1",
      "answer": "Respuesta 1"
    },
    {
      "question": "Pregunta 2",
      "answer": "Respuesta 2"
    }
  ]
}
```

### Ejemplo Completo de Preguntas

```json
{
  "title": "Preguntas Frecuentes",
  "questions": [
    {
      "question": "¿Cuánto tiempo tarda el envío?",
      "answer": "El envío tarda entre 3 a 5 días hábiles dependiendo de tu ubicación. Para envíos express, el tiempo se reduce a 1-2 días hábiles."
    },
    {
      "question": "¿Aceptan pagos con tarjeta?",
      "answer": "Sí, aceptamos pagos con tarjeta de crédito y débito. También aceptamos transferencias bancarias y pagos en efectivo al momento de la entrega."
    },
    {
      "question": "¿Ofrecen garantía en los productos?",
      "answer": "Todos nuestros productos cuentan con garantía de fábrica. La duración de la garantía varía según el producto, pero generalmente es de 1 año. Consulta los detalles de garantía en la página de cada producto."
    }
  ]
}
```

---

## 📞 Paso 3: Configurar Sección de Contacto

### Estructura

```json
"contact": {
  "text": "¿No encontraste lo que buscabas?",
  "button": {
    "text": "Contáctanos",
    "href": "https://wa.me/51987654321"
  }
}
```

### Explicación de Campos

#### `"text"` - Texto de Contacto
- El mensaje que aparece antes del botón
- Invita a contactar si no encontraron respuesta
- Ejemplo: `"¿No encontraste lo que buscabas?"`, `"¿Tienes otra pregunta?"`

#### `"button"` - Botón de Contacto
- **`"text"`** - Texto del botón (ej: `"Contáctanos"`, `"Hablar con Soporte"`)
- **`"href"`** - Link del botón (puede ser WhatsApp, email, o página de contacto)

### Ejemplos

**Ejemplo con WhatsApp:**
```json
"contact": {
  "text": "¿No encontraste lo que buscabas?",
  "button": {
    "text": "Contáctanos por WhatsApp",
    "href": "https://wa.me/51966963210"
  }
}
```

**Ejemplo con Email:**
```json
"contact": {
  "text": "¿Tienes otra pregunta?",
  "button": {
    "text": "Envíanos un Email",
    "href": "mailto:contacto@computron.com"
  }
}
```

**Ejemplo con Página:**
```json
"contact": {
  "text": "¿Necesitas más ayuda?",
  "button": {
    "text": "Ir a Contacto",
    "href": "contacto.html"
  }
}
```

### Consejos

1. **Texto Atractivo:** Invita a contactar de manera amigable
2. **Botón Claro:** El texto del botón debe indicar claramente la acción
3. **Link Correcto:** Verifica que el link funcione correctamente

---

## 📝 Paso 4: Cómo Escribir Buenas Preguntas y Respuestas

### Para las Preguntas:

1. **Claras y Directas:**
   - Usa lenguaje simple
   - Haz preguntas que los clientes realmente harían
   - Evita jerga técnica innecesaria

2. **Específicas:**
   - Mejor: "¿Cuánto tiempo tarda el envío?"
   - Peor: "¿Información sobre envíos?"

3. **Comunes:**
   - Piensa en las dudas más frecuentes de tus clientes
   - Incluye preguntas sobre envío, pagos, garantías, etc.

### Para las Respuestas:

1. **Completas:**
   - Responde completamente la pregunta
   - Incluye toda la información relevante
   - No dejes información importante fuera

2. **Organizadas:**
   - Usa párrafos cortos
   - Puedes usar listas si es necesario
   - Separa información importante

3. **Útiles:**
   - Proporciona información práctica
   - Incluye detalles específicos cuando sea posible
   - Menciona pasos a seguir si aplica

### Ejemplos de Buenas Preguntas y Respuestas

**Ejemplo 1: Envío**
```json
{
  "question": "¿Cuánto tiempo tarda el envío?",
  "answer": "El envío estándar tarda entre 3 a 5 días hábiles en llegar a tu domicilio. Para envíos express, el tiempo se reduce a 1-2 días hábiles con un costo adicional. Los envíos se realizan de lunes a viernes."
}
```

**Ejemplo 2: Pagos**
```json
{
  "question": "¿Qué métodos de pago aceptan?",
  "answer": "Aceptamos múltiples métodos de pago:\n\n- Tarjetas de crédito y débito (Visa, Mastercard)\n- Transferencias bancarias\n- Pago en efectivo al momento de la entrega\n- Yape y Plin (solo para pedidos locales)"
}
```

**Ejemplo 3: Garantía**
```json
{
  "question": "¿Ofrecen garantía en los productos?",
  "answer": "Sí, todos nuestros productos cuentan con garantía de fábrica. La duración varía según el producto:\n\n- Componentes: 1 año de garantía\n- Periféricos: 6 meses a 1 año\n- Accesorios: 3 a 6 meses\n\nLa garantía cubre defectos de fabricación. Conserva tu boleta de compra para hacer válida la garantía."
}
```

**Nota:** Puedes usar `\n\n` para crear saltos de línea y párrafos en las respuestas.

---

## 🎨 Paso 5: Archivo Completo de Ejemplo

### Estructura Completa

```json
{
  "title": "Preguntas Frecuentes",
  "subtitle": "Resolvemos las dudas más comunes",
  "questions": [
    {
      "question": "Tu pregunta aquí",
      "answer": "Tu respuesta aquí"
    },
    {
      "question": "Otra pregunta",
      "answer": "Otra respuesta"
    }
  ],
  "contact": {
    "text": "¿No encontraste lo que buscabas?",
    "button": {
      "text": "Contáctanos",
      "href": "https://wa.me/51987654321"
    }
  }
}
```

### Ejemplo Real Completo

```json
{
  "title": "Preguntas Frecuentes",
  "subtitle": "Resolvemos las dudas más comunes sobre nuestros productos y servicios",
  "questions": [
    {
      "question": "¿Cuánto tiempo tarda el envío?",
      "answer": "En Lima Metropolitana, realizamos entregas en 24-48 horas hábiles. Para provincias, el tiempo de entrega oscila entre 3 a 7 días hábiles dependiendo de la ubicación."
    },
    {
      "question": "¿Qué métodos de pago aceptan?",
      "answer": "Aceptamos pagos con tarjeta de crédito, débito, transferencia bancaria y efectivo al momento de la entrega. También ofrecemos opciones de pago en cuotas sin intereses en compras mayores a S/ 500."
    },
    {
      "question": "¿Los productos tienen garantía?",
      "answer": "Sí, todos nuestros productos cuentan con garantía oficial del fabricante. La duración de la garantía varía según el producto (generalmente entre 1 a 3 años)."
    },
    {
      "question": "¿Ofrecen soporte técnico después de la compra?",
      "answer": "Absolutamente. Nuestro equipo de técnicos especializados está disponible para ayudarte con la instalación, configuración y solución de problemas."
    }
  ],
  "contact": {
    "text": "¿No encontraste lo que buscabas?",
    "button": {
      "text": "Contáctanos",
      "href": "https://wa.me/51966963210"
    }
  }
}
```

---

## 📋 Paso 6: Ejemplo Paso a Paso

Vamos a agregar preguntas desde cero:

### Situación: Quieres agregar 3 preguntas sobre envíos, pagos y garantías

#### Paso 5.1: Abrir el Archivo

1. Ve a la carpeta del proyecto
2. Abre: `src/data/faq-config.json`
3. Ábrelo con un editor de texto

#### Paso 6.2: Ver la Estructura Actual

Verás algo como esto:

```json
{
  "title": "Preguntas Frecuentes",
  "subtitle": "Resolvemos las dudas más comunes",
  "questions": [],
  "contact": {
    "text": "¿No encontraste lo que buscabas?",
    "button": {
      "text": "Contáctanos",
      "href": "https://wa.me/51987654321"
    }
  }
}
```

#### Paso 6.3: Configurar Título y Subtítulo

```json
"title": "Preguntas Frecuentes",
"subtitle": "Resolvemos las dudas más comunes sobre nuestros productos y servicios"
```

#### Paso 6.4: Agregar la Primera Pregunta

Dentro de `"questions"`, agrega:

```json
{
  "question": "¿Cuánto tiempo tarda el envío?",
  "answer": "El envío estándar tarda entre 3 a 5 días hábiles. Para envíos express, el tiempo se reduce a 1-2 días hábiles."
}
```

#### Paso 6.5: Agregar Más Preguntas

Después de la primera pregunta, agrega una coma y la siguiente:

```json
{
  "title": "Preguntas Frecuentes",
  "subtitle": "Resolvemos las dudas más comunes",
  "questions": [
    {
      "question": "¿Cuánto tiempo tarda el envío?",
      "answer": "El envío estándar tarda entre 3 a 5 días hábiles."
    },
    {
      "question": "¿Qué métodos de pago aceptan?",
      "answer": "Aceptamos tarjetas de crédito, débito, transferencias bancarias y pago en efectivo."
    },
    {
      "question": "¿Ofrecen garantía?",
      "answer": "Sí, todos nuestros productos cuentan con garantía de fábrica de 1 año."
    }
  ],
  "contact": {
    "text": "¿No encontraste lo que buscabas?",
    "button": {
      "text": "Contáctanos",
      "href": "https://wa.me/51966963210"
    }
  }
}
```

#### Paso 6.6: Configurar Sección de Contacto

```json
"contact": {
  "text": "¿No encontraste lo que buscabas?",
  "button": {
    "text": "Contáctanos",
    "href": "https://wa.me/51966963210"
  }
}
```

#### Paso 6.7: Guardar y Verificar

1. Guarda el archivo `faq-config.json`
2. Cierra el editor
3. Abre tu navegador
4. Ve a la página principal (index.html)
5. Desplázate hasta la sección de FAQ
6. Verifica que las preguntas aparezcan correctamente
7. Haz clic en cada pregunta para verificar que se expandan

---

## ⚠️ Errores Comunes y Soluciones

### Error 1: Falta Coma Entre Preguntas

**Problema:** El archivo no funciona y aparece error.

**Solución:** Siempre agrega una coma después de cada pregunta, excepto la última.

**Correcto:**
```json
"questions": [
  {
    "question": "Pregunta 1",
    "answer": "Respuesta 1"
  },    ← Coma aquí
  {
    "question": "Pregunta 2",
    "answer": "Respuesta 2"
  }     ← Sin coma aquí (es la última)
]
```

**Incorrecto:**
```json
"questions": [
  {
    "question": "Pregunta 1",
    "answer": "Respuesta 1"
  }     ← Falta la coma
  {
    "question": "Pregunta 2",
    "answer": "Respuesta 2"
  }
]
```

### Error 2: Campo Faltante

**Problema:** Una pregunta no se muestra correctamente.

**Solución:** Cada pregunta debe tener ambos campos: `"question"` y `"answer"`.

**Correcto:**
```json
{
  "question": "¿Cuánto tarda el envío?",
  "answer": "3 a 5 días hábiles"
}
```

**Incorrecto:**
```json
{
  "question": "¿Cuánto tarda el envío?"
  ← Falta el campo "answer"
}
```

### Error 3: Texto Demasiado Largo

**Problema:** La respuesta es muy larga y difícil de leer.

**Solución:** Divide respuestas largas en párrafos usando `\n\n`.

**Correcto:**
```json
"answer": "Primer párrafo con información importante.\n\nSegundo párrafo con más detalles.\n\nTercer párrafo con información adicional."
```

**Incorrecto:**
```json
"answer": "Un párrafo muy largo sin separaciones que es difícil de leer y puede confundir al usuario porque tiene demasiada información junta sin organización..."
```

### Error 4: Caracteres Especiales

**Problema:** Los signos de interrogación o acentos causan problemas.

**Solución:** Asegúrate de usar comillas correctas y codificación UTF-8.

**Correcto:**
```json
"question": "¿Cuánto tiempo tarda el envío?"
```

**Incorrecto:**
```json
"question": "Cuanto tiempo tarda el envio?"  ← Sin acentos ni signos
```

### Error 5: Formato JSON Incorrecto

**Problema:** El archivo no se carga y aparece error en la consola.

**Solución:** Verifica que:
- Todas las comillas sean dobles `"`
- Todas las llaves `{ }` estén cerradas
- Todos los corchetes `[ ]` estén cerrados
- Todas las comas estén en el lugar correcto

**Correcto:**
```json
{
  "title": "Preguntas Frecuentes",
  "questions": [
    {
      "question": "Pregunta",
      "answer": "Respuesta"
    }
  ]
}
```

**Incorrecto:**
```json
{
  "title": "Preguntas Frecuentes",  ← Falta la coma
  "questions": [
    {
      "question": "Pregunta",
      "answer": "Respuesta"
    }  ← Falta cerrar el corchete
}
```

---

## ✅ Checklist Antes de Guardar

Revisa cada punto:

### Título y Subtítulo:
- [ ] El título está configurado
- [ ] El subtítulo está configurado
- [ ] Ambos son claros y descriptivos
- [ ] El título es corto (máximo 3-4 palabras)
- [ ] El subtítulo es descriptivo (máximo 15-20 palabras)

### Preguntas:
- [ ] Cada pregunta tiene el campo `"question"`
- [ ] Cada pregunta tiene el campo `"answer"`
- [ ] Las preguntas son claras y directas
- [ ] Las respuestas son completas e informativas
- [ ] Hay una coma después de cada pregunta (excepto la última)
- [ ] Los textos tienen buena ortografía y gramática

### Contacto:
- [ ] El texto de contacto está configurado
- [ ] El botón tiene texto y link
- [ ] El link es correcto y funcional

### Archivo:
- [ ] Todas las comas están correctas
- [ ] Todas las llaves `{ }` están cerradas
- [ ] Todos los corchetes `[ ]` están cerradas
- [ ] Todas las comillas son dobles `"`
- [ ] El formato JSON es válido

---

## 💡 Consejos Profesionales

### Para las Preguntas:

1. **Piensa como Cliente:**
   - ¿Qué preguntarías si fueras cliente?
   - ¿Qué dudas tienen tus clientes frecuentemente?
   - Revisa consultas anteriores para identificar patrones

2. **Organiza por Temas:**
   - Envíos y entregas
   - Pagos y facturación
   - Garantías y devoluciones
   - Productos y especificaciones
   - Contacto y soporte

3. **Actualiza Regularmente:**
   - Agrega nuevas preguntas según surjan
   - Actualiza respuestas si cambian políticas
   - Elimina preguntas que ya no son relevantes

### Para las Respuestas:

1. **Sé Específico:**
   - Incluye números, fechas, tiempos cuando sea posible
   - Menciona pasos específicos si aplica
   - Proporciona información de contacto cuando sea relevante

2. **Usa Formato Legible:**
   - Párrafos cortos
   - Listas cuando sea apropiado
   - Saltos de línea para separar información

3. **Sé Honesto:**
   - No prometas lo que no puedes cumplir
   - Sé claro sobre limitaciones
   - Proporciona información precisa

### Estructura Recomendada:

1. **Preguntas sobre Envíos** (3-5 preguntas)
2. **Preguntas sobre Pagos** (2-4 preguntas)
3. **Preguntas sobre Productos** (3-5 preguntas)
4. **Preguntas sobre Garantías** (2-3 preguntas)
5. **Preguntas sobre Contacto** (1-2 preguntas)

**Total recomendado:** 10-20 preguntas (no demasiadas, pero suficientes)

---

## 🔍 Cómo Verificar que Funcionó

### Verificación Visual:

1. **Abre la página principal** (index.html)
2. **Desplázate hasta la sección FAQ** (o haz clic en el link del footer)
3. **El título debería aparecer** arriba
4. **Las preguntas deberían estar listadas** en formato de acordeón

### Verificación Funcional:

1. **Haz clic en cada pregunta:**
   - Debería expandirse mostrando la respuesta
   - Al hacer clic de nuevo, debería contraerse
   - Solo una pregunta debería estar expandida a la vez

2. **Verifica el contenido:**
   - Los textos deberían ser legibles
   - Las respuestas deberían ser completas
   - No debería haber errores de formato

### Verificación Técnica:

1. **Abre la consola del navegador** (presiona F12)
2. **Busca errores en rojo**
3. **Si hay errores, revisa:**
   - El formato del JSON
   - Las comas y llaves
   - La sintaxis del archivo

---

## 🆘 Solución de Problemas

### Las Preguntas No Aparecen:

1. Verifica que el archivo `faq-config.json` existe
2. Revisa que el formato JSON sea correcto
3. Abre la consola del navegador (F12) y busca errores
4. Verifica que el archivo esté guardado correctamente
5. Asegúrate de que haya al menos una pregunta en la lista

### El Acordeón No Funciona:

1. Verifica que el archivo `faq-loader.js` esté cargado
2. Revisa la consola del navegador para errores de JavaScript
3. Asegúrate de que el HTML tenga el id `faq-root`

### Los Textos No Se Ven Bien:

1. Verifica que no haya caracteres especiales mal codificados
2. Revisa que las comillas sean correctas
3. Asegúrate de usar UTF-8 en el archivo

### Error de Formato JSON:

1. Usa un validador JSON online para verificar el formato
2. Revisa cada coma, llave y corchete
3. Asegúrate de que todas las comillas sean dobles
4. Verifica que no haya comas de más al final

---

## 📚 Resumen Final

**Archivo de Configuración:**
- `src/data/faq-config.json` - Contiene todas las preguntas y respuestas

**Estructura:**
- Título y subtítulo de la sección
- Lista de preguntas con respuestas
- Sección de contacto con botón

**Formato de una Pregunta:**
```json
{
  "question": "¿Tu pregunta?",
  "answer": "Tu respuesta completa aquí."
}
```

**Reglas de Oro:**
- Cada pregunta debe tener `question` y `answer`
- Coma después de cada pregunta (excepto la última)
- Preguntas claras y directas
- Respuestas completas e informativas
- Formato JSON válido

**Cantidad Recomendada:**
- 10-20 preguntas es un buen número
- Organizadas por temas
- Actualizadas regularmente

---

**Última Actualización:** 2025

