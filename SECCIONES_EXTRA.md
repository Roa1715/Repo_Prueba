# Secciones y funciones extra (copiar y pegar)

Para cuando el enunciado pida algo más. Cada bloque tiene su HTML (va dentro de `<main>`, entre secciones) y, si lo necesita, su JavaScript (va al final de `script.js`). Los colores usan el mismo `rgb(...)` de la plantilla.

Regla útil: para mostrar u ocultar algo con JavaScript se usa `classList.toggle('hidden')`. Si el elemento ya tiene otra clase de `display` como `flex` o `grid`, usa `remove('hidden')` y `add('flex')` (y al revés para cerrar), porque dos clases de `display` se pelean.

---

## 1. Planes o precios (solo HTML)
```html
<section id="planes" class="max-w-6xl mx-auto px-4 py-12 md:py-16">
  <h2 class="text-3xl font-bold text-center text-[rgb(34,30,28)]">Planes</h2>
  <div class="mt-10 grid gap-6 md:grid-cols-3">
    <article class="rounded-2xl border border-[rgb(228,220,209)] bg-white p-6 text-center">
      <h3 class="text-lg font-bold text-[rgb(34,30,28)]">Básico</h3>
      <p class="mt-2 text-4xl font-bold text-[rgb(184,92,56)]">$50.000<span class="text-base font-medium text-[rgb(92,83,76)]">/mes</span></p>
      <ul class="mt-4 space-y-2 text-sm">
        <li>Primer beneficio</li>
        <li>Segundo beneficio</li>
      </ul>
      <a href="#contacto" class="mt-6 inline-block rounded-lg bg-[rgb(184,92,56)] px-6 py-2 font-semibold text-white">Elegir</a>
    </article>
    <!-- Plan destacado: borde de color más grueso -->
    <article class="rounded-2xl border-2 border-[rgb(184,92,56)] bg-white p-6 text-center">
      <h3 class="text-lg font-bold text-[rgb(34,30,28)]">Pro</h3>
      <p class="mt-2 text-4xl font-bold text-[rgb(184,92,56)]">$90.000<span class="text-base font-medium text-[rgb(92,83,76)]">/mes</span></p>
      <ul class="mt-4 space-y-2 text-sm">
        <li>Todo lo del Básico</li>
        <li>Beneficio extra</li>
      </ul>
      <a href="#contacto" class="mt-6 inline-block rounded-lg bg-[rgb(184,92,56)] px-6 py-2 font-semibold text-white">Elegir</a>
    </article>
    <article class="rounded-2xl border border-[rgb(228,220,209)] bg-white p-6 text-center">
      <h3 class="text-lg font-bold text-[rgb(34,30,28)]">Familiar</h3>
      <p class="mt-2 text-4xl font-bold text-[rgb(184,92,56)]">$150.000<span class="text-base font-medium text-[rgb(92,83,76)]">/mes</span></p>
      <ul class="mt-4 space-y-2 text-sm">
        <li>Para 4 personas</li>
        <li>Beneficio extra</li>
      </ul>
      <a href="#contacto" class="mt-6 inline-block rounded-lg bg-[rgb(184,92,56)] px-6 py-2 font-semibold text-white">Elegir</a>
    </article>
  </div>
</section>
```

## 2. Testimonios (solo HTML)
```html
<section class="bg-[rgb(239,233,224)] py-12 md:py-16">
  <div class="max-w-6xl mx-auto px-4">
    <h2 class="text-3xl font-bold text-center text-[rgb(34,30,28)]">Lo que dicen nuestros clientes</h2>
    <div class="mt-10 grid gap-6 md:grid-cols-2">
      <figure class="rounded-2xl bg-white p-6">
        <blockquote>“Texto del testimonio en una o dos frases.”</blockquote>
        <figcaption class="mt-4 flex items-center gap-3">
          <img src="https://picsum.photos/seed/persona1/100/100" alt="Foto de María López" class="h-12 w-12 rounded-full object-cover">
          <span class="text-sm font-semibold text-[rgb(34,30,28)]">María López</span>
        </figcaption>
      </figure>
      <figure class="rounded-2xl bg-white p-6">
        <blockquote>“Otro testimonio corto.”</blockquote>
        <figcaption class="mt-4 flex items-center gap-3">
          <img src="https://picsum.photos/seed/persona2/100/100" alt="Foto de Carlos Pérez" class="h-12 w-12 rounded-full object-cover">
          <span class="text-sm font-semibold text-[rgb(34,30,28)]">Carlos Pérez</span>
        </figcaption>
      </figure>
    </div>
  </div>
</section>
```

## 3. Banner de llamada a la acción (solo HTML)
```html
<section class="max-w-6xl mx-auto px-4 py-12">
  <div class="rounded-2xl bg-[rgb(184,92,56)] px-6 py-10 text-center text-white">
    <h2 class="text-2xl font-bold md:text-3xl">¿Listo para empezar?</h2>
    <p class="mt-2">Una frase que invita a escribirnos hoy.</p>
    <a href="#contacto" class="mt-5 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-[rgb(184,92,56)]">Agendar</a>
  </div>
</section>
```

## 4. Preguntas frecuentes con acordeón (HTML + JavaScript)
```html
<section id="faq" class="max-w-3xl mx-auto px-4 py-12 md:py-16">
  <h2 class="text-3xl font-bold text-center text-[rgb(34,30,28)]">Preguntas frecuentes</h2>
  <div class="mt-8 space-y-3">
    <div class="rounded-xl border border-[rgb(228,220,209)] bg-white">
      <button type="button" aria-expanded="false" class="faq-btn flex w-full items-center justify-between px-5 py-4 text-left font-semibold text-[rgb(34,30,28)]">
        ¿Primera pregunta?
        <span class="material-symbols-outlined">expand_more</span>
      </button>
      <p class="faq-respuesta hidden px-5 pb-4 text-sm">Respuesta a la primera pregunta.</p>
    </div>
    <div class="rounded-xl border border-[rgb(228,220,209)] bg-white">
      <button type="button" aria-expanded="false" class="faq-btn flex w-full items-center justify-between px-5 py-4 text-left font-semibold text-[rgb(34,30,28)]">
        ¿Segunda pregunta?
        <span class="material-symbols-outlined">expand_more</span>
      </button>
      <p class="faq-respuesta hidden px-5 pb-4 text-sm">Respuesta a la segunda pregunta.</p>
    </div>
  </div>
</section>
```
```js
// ACORDEÓN: al pulsar la pregunta se muestra u oculta su respuesta.
document.querySelectorAll('.faq-btn').forEach((boton) => {
  boton.addEventListener('click', () => {
    const respuesta = boton.nextElementSibling;
    const estaOculta = respuesta.classList.toggle('hidden');
    boton.setAttribute('aria-expanded', String(!estaOculta));
    boton.querySelector('.material-symbols-outlined').textContent = estaOculta ? 'expand_more' : 'expand_less';
  });
});
```

## 5. Filtro de tarjetas por categoría (HTML + JavaScript)
```html
<section id="catalogo" class="max-w-6xl mx-auto px-4 py-12 md:py-16">
  <h2 class="text-3xl font-bold text-center text-[rgb(34,30,28)]">Catálogo</h2>
  <div class="mt-6 flex flex-wrap justify-center gap-2">
    <button type="button" data-filtro="todos" class="filtro rounded-full bg-[rgb(184,92,56)] px-4 py-2 text-sm font-semibold text-white">Todos</button>
    <button type="button" data-filtro="categoria1" class="filtro rounded-full border border-[rgb(228,220,209)] bg-white px-4 py-2 text-sm font-semibold">Categoría 1</button>
    <button type="button" data-filtro="categoria2" class="filtro rounded-full border border-[rgb(228,220,209)] bg-white px-4 py-2 text-sm font-semibold">Categoría 2</button>
  </div>
  <div class="mt-8 grid gap-6 md:grid-cols-3">
    <article data-categoria="categoria1" class="tarjeta rounded-2xl border border-[rgb(228,220,209)] bg-white p-6">
      <h3 class="font-bold text-[rgb(34,30,28)]">Producto A</h3><p class="mt-1 text-sm">Descripción.</p>
    </article>
    <article data-categoria="categoria2" class="tarjeta rounded-2xl border border-[rgb(228,220,209)] bg-white p-6">
      <h3 class="font-bold text-[rgb(34,30,28)]">Producto B</h3><p class="mt-1 text-sm">Descripción.</p>
    </article>
    <article data-categoria="categoria1" class="tarjeta rounded-2xl border border-[rgb(228,220,209)] bg-white p-6">
      <h3 class="font-bold text-[rgb(34,30,28)]">Producto C</h3><p class="mt-1 text-sm">Descripción.</p>
    </article>
  </div>
</section>
```
```js
// FILTRO: muestra solo las tarjetas de la categoría elegida.
const botonesFiltro = document.querySelectorAll('.filtro');
const tarjetas = document.querySelectorAll('.tarjeta');

botonesFiltro.forEach((boton) => {
  boton.addEventListener('click', () => {
    const elegido = boton.dataset.filtro; // lee data-filtro del botón
    tarjetas.forEach((tarjeta) => {
      const ocultar = elegido !== 'todos' && tarjeta.dataset.categoria !== elegido;
      tarjeta.classList.toggle('hidden', ocultar);
    });
  });
});
```
Si piden un **buscador de texto** en vez de categorías, cambia el `<button>` por `<input type="search" id="buscador">` y usa:
```js
const buscador = document.getElementById('buscador');
buscador.addEventListener('input', () => {
  const texto = buscador.value.toLowerCase();
  tarjetas.forEach((tarjeta) => {
    tarjeta.classList.toggle('hidden', !tarjeta.textContent.toLowerCase().includes(texto));
  });
});
```

## 6. Galería con imagen ampliada (HTML + JavaScript)
```html
<section id="galeria" class="max-w-6xl mx-auto px-4 py-12 md:py-16">
  <h2 class="text-3xl font-bold text-center text-[rgb(34,30,28)]">Galería</h2>
  <div class="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
    <img src="https://picsum.photos/seed/g1/600/600" alt="Foto 1 de la galería" class="galeria-img h-40 w-full cursor-pointer rounded-xl object-cover">
    <img src="https://picsum.photos/seed/g2/600/600" alt="Foto 2 de la galería" class="galeria-img h-40 w-full cursor-pointer rounded-xl object-cover">
    <img src="https://picsum.photos/seed/g3/600/600" alt="Foto 3 de la galería" class="galeria-img h-40 w-full cursor-pointer rounded-xl object-cover">
    <img src="https://picsum.photos/seed/g4/600/600" alt="Foto 4 de la galería" class="galeria-img h-40 w-full cursor-pointer rounded-xl object-cover">
  </div>
</section>

<!-- Ventana con la imagen grande (poner justo antes del footer) -->
<div id="modal" role="dialog" aria-modal="true" aria-label="Imagen ampliada" class="hidden fixed inset-0 z-50 items-center justify-center bg-black/80 p-4">
  <button id="cerrar-modal" type="button" aria-label="Cerrar" class="absolute right-4 top-4 text-white">
    <span class="material-symbols-outlined text-4xl">close</span>
  </button>
  <img id="modal-img" src="" alt="" class="max-h-[85vh] max-w-full rounded-xl">
</div>
```
```js
// GALERÍA: al pulsar una foto se abre grande; se cierra con la X, al pulsar el fondo o con Escape.
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');

function abrirModal(imagen) {
  modalImg.src = imagen.src;
  modalImg.alt = imagen.alt;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}
function cerrarModal() {
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

document.querySelectorAll('.galeria-img').forEach((img) => {
  img.addEventListener('click', () => abrirModal(img));
});
document.getElementById('cerrar-modal').addEventListener('click', cerrarModal);
modal.addEventListener('click', (e) => { if (e.target === modal) cerrarModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrarModal(); });
```

## 7. Estadísticas con contador animado (HTML + JavaScript)
```html
<section class="max-w-6xl mx-auto px-4 py-12">
  <div class="grid grid-cols-2 gap-6 text-center md:grid-cols-4">
    <div><p class="text-4xl font-bold text-[rgb(184,92,56)]">+<span class="contador" data-meta="140">0</span></p><p class="text-sm">Proyectos</p></div>
    <div><p class="text-4xl font-bold text-[rgb(184,92,56)]"><span class="contador" data-meta="35">0</span>%</p><p class="text-sm">Ahorro</p></div>
    <div><p class="text-4xl font-bold text-[rgb(184,92,56)]"><span class="contador" data-meta="12">0</span></p><p class="text-sm">Años</p></div>
    <div><p class="text-4xl font-bold text-[rgb(184,92,56)]"><span class="contador" data-meta="98">0</span>%</p><p class="text-sm">Clientes felices</p></div>
  </div>
</section>
```
```js
// CONTADOR: cuenta desde 0 hasta data-meta cuando el número aparece en pantalla.
function animarContador(elemento) {
  const meta = Number(elemento.dataset.meta);
  const pasos = 60;                 // cuántas veces se actualiza
  let actual = 0;
  const temporizador = setInterval(() => {
    actual += meta / pasos;
    if (actual >= meta) {
      actual = meta;
      clearInterval(temporizador);
    }
    elemento.textContent = Math.round(actual);
  }, 20);
}

const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      animarContador(entrada.target);
      observador.unobserve(entrada.target); // solo una vez
    }
  });
});
document.querySelectorAll('.contador').forEach((c) => observador.observe(c));
```
