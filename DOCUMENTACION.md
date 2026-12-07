# Documentación del proyecto

> Plantilla ya llenada para la página base. Cambia lo que esté entre `[corchetes]` y borra lo que tu versión no tenga.
> Tiempo estimado para completarla: 10 a 15 minutos.

## 1. Descripción
**[Nombre del sitio]** es una página web [de qué negocio o tema] que muestra [servicios / productos / información] y permite que las personas [contactar / suscribirse / reservar]. Está hecha solo con HTML, Tailwind CSS y JavaScript, sin librerías adicionales.

## 2. Tecnologías
| Tecnología | Para qué se usó |
|---|---|
| HTML5 | Estructura semántica (`header`, `nav`, `main`, `section`, `article`, `footer`) |
| Tailwind CSS 4 (CDN) | Todos los estilos con clases de utilidad, sin archivo CSS propio |
| JavaScript | Menú móvil, validación del formulario, botón de volver arriba [y las extras que agregues] |
| Google Fonts | Fuente [Plus Jakarta Sans] |
| Material Symbols | Iconos |

## 3. Cómo ejecutarlo
1. Descarga o clona el repositorio.
2. Abre `index.html` en el navegador (necesita internet para cargar Tailwind, la fuente y los iconos).

## 4. Estructura de archivos
```
├── index.html          estructura y estilos (clases de Tailwind)
├── script.js           comportamiento (JavaScript)
└── DOCUMENTACION.md    este documento
```

## 5. Diseño

### Paleta de colores
| Uso | RGB |
|---|---|
| Color principal (botones, acentos) | `rgb(184, 92, 56)` |
| Fondo de la página | `rgb(248, 245, 240)` |
| Fondo de la sección alterna | `rgb(239, 233, 224)` |
| Texto oscuro y footer | `rgb(34, 30, 28)` |
| Texto de párrafos | `rgb(92, 83, 76)` |
| Bordes | `rgb(228, 220, 209)` |

Los colores se escribieron con valores arbitrarios de Tailwind, por ejemplo `bg-[rgb(184,92,56)]`.

### Tipografía e iconos
- Fuente: [Plus Jakarta Sans], pesos 400, 500, 600 y 700.
- Iconos: Material Symbols Outlined ([architecture, home, build, star, check_circle, menu, close, arrow_upward]).

### Imágenes
| Imagen | Dónde se usa | Fuente |
|---|---|---|
| Principal | Hero, a la derecha del texto | [picsum.photos / enlace del enunciado] |
| Segunda | Sección «Nosotros», a la izquierda | [fuente] |

Todas tienen texto alternativo (`alt`) y `object-cover` para que no se deformen.

## 6. Secciones de la página
| Sección | Contenido | Etiquetas principales |
|---|---|---|
| Encabezado | Logo, menú de navegación y botón de contacto | `header`, `nav` |
| Hero | Título (`h1`), texto, botón e imagen | `section`, `h1`, `img` |
| Servicios | Tres tarjetas con icono | `section`, `article`, `h3` |
| Nosotros | Imagen y texto con lista de puntos | `section`, `ul` |
| Contacto | Formulario de nombre, correo y mensaje | `form`, `label`, `input`, `textarea` |
| Pie de página | Datos de contacto y año | `footer` |

## 7. Funcionalidades de JavaScript
| Función | Qué hace | Cómo funciona |
|---|---|---|
| Menú móvil | Muestra u oculta el menú en pantallas pequeñas | `addEventListener('click')` en el botón y `classList.toggle('hidden')` en el menú; actualiza `aria-expanded` y cambia el icono |
| Validación del formulario | Revisa nombre (mínimo 3 letras), correo (formato válido) y mensaje (mínimo 10 caracteres) | Evento `submit` con `preventDefault()`; funciones `validarNombre`, `validarCorreo` y `validarMensaje` devuelven el texto del error; `mostrarError` lo muestra bajo el campo |
| Mensaje de éxito | Confirma el envío y limpia el formulario | Se quita la clase `hidden` del mensaje y se llama a `formulario.reset()` |
| Botón volver arriba | Aparece al bajar más de 300 px | Evento `scroll` y `window.scrollY` |
| Año automático | Actualiza el año del footer | `new Date().getFullYear()` |
| [Función extra] | [Qué hace] | [Cómo funciona] |

## 8. Accesibilidad
- HTML semántico y un solo `h1`.
- Todas las imágenes tienen `alt`.
- Cada campo del formulario tiene su `label` enlazado con `for` e `id`.
- Los errores se muestran con texto, no solo con color, y el campo inválido lleva `aria-invalid`.
- El botón del menú usa `aria-label`, `aria-expanded` y `aria-controls`.
- El mensaje de éxito usa `role="status"`.
- Contraste alto entre texto y fondo.

## 9. Diseño adaptable (responsive)
Se diseñó primero para móvil y se amplía con el prefijo `md:` (desde 768 px):
- Servicios: 1 columna en móvil y 3 en escritorio (`grid md:grid-cols-3`).
- Hero y Nosotros: apilados en móvil y en dos columnas en escritorio (`md:grid-cols-2`).
- Menú: botón de hamburguesa en móvil (`md:hidden`) y enlaces visibles en escritorio (`hidden md:flex`).

## 10. Pruebas manuales
| Prueba | Resultado esperado | ¿Pasó? |
|---|---|---|
| Abrir la página en 1280 px | Se ve la navegación completa y las tarjetas en 3 columnas | [ ] |
| Abrir en 390 px (F12, modo móvil) | No hay scroll horizontal y aparece el botón de menú | [ ] |
| Pulsar el botón de menú | Se abre y el icono cambia a «close» | [ ] |
| Enviar el formulario vacío | Aparecen los 3 errores y no hay mensaje de éxito | [ ] |
| Escribir un correo sin `@` | Aparece el error del correo | [ ] |
| Enviar el formulario completo | Aparece el mensaje de éxito y los campos se limpian | [ ] |
| Bajar la página | Aparece el botón de volver arriba | [ ] |
| Revisar la consola (F12) | Sin errores | [ ] |

## 11. Bitácora
| Paso | Qué hice | Problema | Solución |
|---|---|---|---|
| 1 | Leí el enunciado y listé colores, fuente, imágenes y secciones | [ninguno] | |
| 2 | Armé la estructura HTML | [ejemplo: el hero no quedaba en dos columnas] | [usé `grid md:grid-cols-2`] |
| 3 | Apliqué colores y fuente | | |
| 4 | Agregué imágenes e iconos | | |
| 5 | Hice el formulario | | |
| 6 | Escribí el JavaScript | [ejemplo: el menú no se cerraba] | [usé `classList.toggle`] |
| 7 | Revisé en móvil y en escritorio | | |

## 12. Cómo explicarlo (preguntas probables)
- **¿Qué hace `querySelectorAll`?** Busca todos los elementos que coinciden con un selector y devuelve una lista que se puede recorrer con `forEach`.
- **¿Qué hace `addEventListener`?** Le dice a un elemento qué función ejecutar cuando ocurre un evento, como `click` o `submit`.
- **¿Para qué sirve `preventDefault()`?** Evita el comportamiento por defecto; en el formulario, que la página se recargue al enviar.
- **¿Qué hace `classList.toggle('hidden')`?** Pone la clase si no está y la quita si está; así se muestra u oculta un elemento.
- **¿Por qué `novalidate` en el formulario?** Para que el navegador no use sus mensajes y se vean los mensajes propios del JavaScript.
- **¿Para qué sirve `required`?** Marca el campo como obligatorio; sigue siendo útil para accesibilidad aunque la validación la haga JavaScript.
- **¿Por qué `md:grid-cols-3`?** Tailwind es móvil primero: sin prefijo vale para todo, y con `md:` desde 768 px.
- **¿Por qué `alt` en las imágenes?** Para quien usa lector de pantalla y para cuando la imagen no carga.
- **¿Por qué `script.js` va al final con `defer`?** Para que el HTML ya esté cargado cuando el script busque los elementos.
