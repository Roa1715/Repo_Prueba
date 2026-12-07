// script.js — JavaScript básico de la página (sin librerías).
// Cada bloque es independiente: si el enunciado no lo pide, bórralo.
// Cómo funciona cada uno está explicado en DOCUMENTACION.md.

// 1. MENÚ MÓVIL ----------------------------------------------------------
// Al pulsar el botón se muestra u oculta el menú (clase "hidden" de Tailwind).
const btnMenu = document.getElementById('btn-menu');
const menuMovil = document.getElementById('menu-movil');
const iconoMenu = document.getElementById('icono-menu');

if (btnMenu && menuMovil) {
  btnMenu.addEventListener('click', () => {
    const estaOculto = menuMovil.classList.toggle('hidden'); // true si quedó oculto
    btnMenu.setAttribute('aria-expanded', String(!estaOculto)); // accesibilidad
    iconoMenu.textContent = estaOculto ? 'menu' : 'close';      // cambia el icono
  });

  // Al elegir un enlace, el menú se vuelve a cerrar.
  menuMovil.querySelectorAll('a').forEach((enlace) => {
    enlace.addEventListener('click', () => {
      menuMovil.classList.add('hidden');
      btnMenu.setAttribute('aria-expanded', 'false');
      iconoMenu.textContent = 'menu';
    });
  });
}

// 2. AÑO AUTOMÁTICO EN EL FOOTER ------------------------------------------
const anio = document.getElementById('anio');
if (anio) anio.textContent = new Date().getFullYear();

// 3. BOTÓN "VOLVER ARRIBA" --------------------------------------------------
// Se muestra cuando la persona ya bajó más de 300 px.
const btnArriba = document.getElementById('btn-arriba');
if (btnArriba) {
  window.addEventListener('scroll', () => {
    btnArriba.classList.toggle('hidden', window.scrollY < 300);
  });
}

// 4. VALIDACIÓN DEL FORMULARIO ----------------------------------------------
const formulario = document.getElementById('formulario');

if (formulario) {
  const mensajeExito = document.getElementById('mensaje-exito');

  // Muestra u oculta el mensaje de error de un campo.
  function mostrarError(idCampo, texto) {
    const campo = document.getElementById(idCampo);
    const error = document.getElementById('error-' + idCampo);
    error.textContent = texto;
    error.classList.toggle('hidden', texto === '');
    campo.classList.toggle('border-red-500', texto !== '');
    campo.setAttribute('aria-invalid', String(texto !== ''));
  }

  // Devuelve el texto del error, o '' si el campo está bien.
  function validarNombre(valor) {
    if (valor.trim().length < 3) return 'Escribe tu nombre (mínimo 3 letras).';
    return '';
  }
  function validarCorreo(valor) {
    const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formatoCorreo.test(valor.trim())) return 'Escribe un correo válido, por ejemplo nombre@correo.com.';
    return '';
  }
  function validarMensaje(valor) {
    if (valor.trim().length < 10) return 'El mensaje debe tener al menos 10 caracteres.';
    return '';
  }

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault(); // evita que la página se recargue

    const errorNombre = validarNombre(formulario.nombre.value);
    const errorCorreo = validarCorreo(formulario.correo.value);
    const errorMensaje = validarMensaje(formulario.mensaje.value);

    mostrarError('nombre', errorNombre);
    mostrarError('correo', errorCorreo);
    mostrarError('mensaje', errorMensaje);

    const todoBien = !errorNombre && !errorCorreo && !errorMensaje;
    mensajeExito.classList.toggle('hidden', !todoBien);

    if (todoBien) {
      formulario.reset(); // limpia los campos
      // Aquí iría el envío real (fetch) si el enunciado lo pidiera.
    }
  });

  // Al escribir de nuevo, el mensaje de éxito desaparece.
  formulario.addEventListener('input', () => mensajeExito.classList.add('hidden'));
}
