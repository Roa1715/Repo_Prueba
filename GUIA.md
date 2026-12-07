# Guía rápida: de enunciado a página con Tailwind

Estilos en `index.html` (solo Tailwind, sin `<style>` ni `style=""`) y comportamiento en `script.js`. Si el enunciado pide algo más (planes, testimonios, filtro, galería, acordeón, contador), está en `SECCIONES_EXTRA.md`. Documenta lo que hagas con `DOCUMENTACION.md`.

## 1. Lee el enunciado y llena esta lista

| Pregunta | Dónde lo veo en el enunciado | Qué toco en `index.html` |
|---|---|---|
| ¿Cómo se llama el sitio? | Nombre / marca | `<title>`, logo del header y footer |
| ¿Cuál es el título principal? | Título / H1 | El único `<h1>` del hero |
| ¿Qué imágenes pide y dónde van? | Tipo de imagen | Los `<img src="...">` y su `alt` |
| ¿Lleva formulario? ¿Qué campos? | Con / sin formulario | Sección 5 (borrar o editar) |
| ¿Qué colores usa? | Paleta en RGB | Buscar y reemplazar (punto 3) |
| ¿Qué fuente usa? | Tipografía | El `<link>` de Google Fonts y la clase `font-[...]` del `<body>` |
| ¿Qué iconos usa? | Lista de iconos | Los `<span class="material-symbols-outlined">` |
| ¿Qué secciones tiene? | Lista de secciones | Copia, borra o reordena las `<section>` |
| ¿Pide interacciones? | Menú, validación, filtro, acordeón, modal, contador | `script.js` y `SECCIONES_EXTRA.md` |

## 2. Orden de trabajo
1. **Estructura:** deja solo las secciones que pide el enunciado.
2. **Textos:** pon título, subtítulos y párrafos.
3. **Colores:** reemplázalos todos de una vez.
4. **Imágenes e iconos.**
5. **Formulario** (o bórralo).
6. **Responsive:** abre F12, activa el modo móvil y revisa que nada se corte.
7. **Revisión final** (punto 9).

## 3. Cambiar los colores en un minuto
Todos los colores están escritos como `rgb(R,G,B)` sin espacios. Con **Ctrl+H** (Buscar y reemplazar) cambias uno en todo el archivo:

| Busca | Es | Reemplaza por el RGB del enunciado |
|---|---|---|
| `184,92,56` | color principal (botones, acentos) | por ejemplo `37,99,235` |
| `248,245,240` | fondo de la página | |
| `239,233,224` | fondo de la sección alterna | |
| `34,30,28` | textos oscuros y footer | |
| `92,83,76` | texto de párrafos | |
| `228,220,209` | bordes | |

Si te dan un color en HEX (`#2563eb`), escríbelo así: `bg-[#2563eb]`, `text-[#2563eb]`, `border-[#2563eb]`.

Clases de color más usadas:
- Fondo: `bg-[rgb(...)]`
- Texto: `text-[rgb(...)]`
- Borde: `border border-[rgb(...)]`

## 4. Imágenes: tres formas de ponerlas
**a) Al lado del texto** (ya está en el hero): el contenedor tiene `grid md:grid-cols-2`. Para cambiar de lado, mueve el `<img>` antes del `<div>` del texto.

**b) De fondo con texto encima:**
```html
<section class="bg-[url(https://picsum.photos/seed/fondo/1600/800)] bg-cover bg-center">
  <div class="bg-black/50 px-4 py-24 text-center text-white">
    <h1 class="text-4xl font-bold">Título</h1>
    <p class="mt-3">Subtítulo</p>
  </div>
</section>
```
**c) En tarjetas:** pon el `<img>` arriba de la tarjeta con `class="w-full h-48 object-cover"`.

Siempre: `alt="descripción"` y `object-cover` para que no se deforme. Cambia `rounded-2xl` por `rounded-full` si la imagen debe ser un círculo (con ancho y alto iguales, por ejemplo `w-24 h-24`).

## 5. Formulario
- **"Sin formulario":** borra toda la sección 5 y cambia el botón del header para que apunte a otra sección.
- **"Con formulario":** cada campo lleva `<label for="x">` y `<input id="x" name="x">`.

| Campo | Código |
|---|---|
| Texto | `<input type="text">` |
| Correo | `<input type="email">` |
| Teléfono | `<input type="tel">` |
| Número | `<input type="number">` |
| Mensaje largo | `<textarea rows="4"></textarea>` |
| Lista | `<select><option>Uno</option></select>` |
| Obligatorio | agrega `required` |

Formulario de solo correo (suscripción):
```html
<form action="#" method="post" class="flex flex-col gap-3 md:flex-row">
  <label for="correo" class="sr-only">Correo</label>
  <input type="email" id="correo" name="correo" required placeholder="tu@correo.com" class="flex-1 rounded-lg border border-[rgb(228,220,209)] px-3 py-2">
  <button type="submit" class="rounded-lg bg-[rgb(184,92,56)] px-6 py-2 font-semibold text-white">Suscribirme</button>
</form>
```

## 6. Fuentes
1. Entra a fonts.google.com y elige la fuente y los pesos.
2. Copia el `<link>` y reemplaza el que está en el `<head>`.
3. Cambia la clase del `<body>`: `font-['Plus_Jakarta_Sans']` por `font-['Poppins']` (si el nombre tiene espacios, usa guion bajo: `font-['Open_Sans']`).
4. Para una fuente distinta en los títulos, agrega la clase al `<h1>` o `<h2>`: `font-['Fraunces']`.

## 7. Iconos
Busca el nombre en fonts.google.com/icons (Material Symbols, estilo Outlined) y escríbelo dentro del `<span>`:
```html
<span class="material-symbols-outlined text-4xl text-[rgb(184,92,56)]">home</span>
```
El tamaño se cambia con `text-2xl`, `text-4xl`, etc.

## 8. Responsive (móvil primero)
Lo que escribes sin prefijo vale para móvil; con `md:` vale para pantallas medianas en adelante.

| Quiero | Clases |
|---|---|
| 1 columna en móvil, 3 en escritorio | `grid gap-6 md:grid-cols-3` |
| Texto e imagen lado a lado en escritorio | `grid gap-10 md:grid-cols-2` |
| Menú oculto en móvil | `hidden md:flex` |
| Título más grande en escritorio | `text-4xl md:text-5xl` |
| Contenido centrado con margen | `max-w-6xl mx-auto px-4` |

## 9. Revisión final
- [ ] Un solo `<h1>`.
- [ ] Todas las imágenes tienen `alt`.
- [ ] Cada `<input>` tiene su `<label>`.
- [ ] No hay `<style>` ni `style=""`.
- [ ] Usé `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`.
- [ ] Los colores son los del enunciado y el texto se lee bien sobre el fondo.
- [ ] Se ve bien en móvil (390 px) y en escritorio (1280 px).
- [ ] Los enlaces del menú llevan a su sección (`href="#id"`).
- [ ] Borré los textos de ejemplo ("Nombre del sitio", "Servicio uno").

## Si el enunciado prohíbe JavaScript o pseudo-selectores
Borra la línea `<script src="script.js" defer>`, quita `novalidate` del formulario y cambia el menú móvil por enlaces visibles. La plantilla no usa `hover:` ni `focus:`. Si la prueba los permite y pide efecto al pasar el mouse, agrega por ejemplo `hover:bg-[rgb(142,64,36)]` al botón.
