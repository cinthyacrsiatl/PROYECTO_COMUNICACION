/* ============================================================
   1. MENÚ MÓVIL (hamburguesa)
   ============================================================ */

const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");

menuToggle.addEventListener("click", function () {
    menu.classList.toggle("abierto");

    const expandido = menu.classList.contains("abierto");
    menuToggle.setAttribute("aria-expanded", expandido);
});

// Cierra el menú al hacer clic en un enlace (solo en móvil)
document.querySelectorAll(".nav-link").forEach(function (enlace) {
    enlace.addEventListener("click", function () {
        menu.classList.remove("abierto");
    });
});


/* ============================================================
   2. RESALTAR EL ENLACE ACTIVO SEGÚN LA SECCIÓN VISIBLE
   ============================================================ */

const secciones = document.querySelectorAll("main section[id]");
const enlacesNav = document.querySelectorAll(".nav-link");

function marcarEnlaceActivo() {

    let actual = "";

    secciones.forEach(function (seccion) {
        const topeSeccion = seccion.offsetTop - 120;
        if (window.scrollY >= topeSeccion) {
            actual = seccion.getAttribute("id");
        }
    });

    enlacesNav.forEach(function (enlace) {
        enlace.classList.remove("activo");
        if (enlace.getAttribute("href") === "#" + actual) {
            enlace.classList.add("activo");
        }
    });

}

window.addEventListener("scroll", marcarEnlaceActivo);


/* ============================================================
   3. ANIMACIÓN "REVEAL" AL HACER SCROLL (Intersection Observer)
   ============================================================ */

const elementosReveal = document.querySelectorAll(".reveal");

const observador = new IntersectionObserver(function (entradas) {

    entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
            entrada.target.classList.add("visible");
            observador.unobserve(entrada.target); // solo se anima una vez
        }
    });

}, { threshold: 0.15 });

elementosReveal.forEach(function (el) {
    observador.observe(el);
});


/* ============================================================
   4. BOTÓN "VOLVER ARRIBA"
   ============================================================ */

const botonArriba = document.getElementById("volverArriba");

window.addEventListener("scroll", function () {
    if (window.scrollY > 500) {
        botonArriba.classList.add("visible");
    } else {
        botonArriba.classList.remove("visible");
    }
});

botonArriba.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});


/* ============================================================
   5. BUSCADOR DE CONSEJOS
   ============================================================ */

const buscador = document.getElementById("buscar");
const consejos = document.querySelectorAll(".consejo");
const sinResultados = document.getElementById("sinResultados");
const botonLimpiar = document.getElementById("limpiarBusqueda");

function filtrarConsejos() {

    const texto = buscador.value.trim().toLowerCase();
    let visibles = 0;

    // Mostramos u ocultamos cada consejo según si contiene el texto buscado
    consejos.forEach(function (consejo) {

        const contenidoOriginal = consejo.dataset.original || consejo.textContent;
        consejo.dataset.original = contenidoOriginal; // guardamos el texto sin resaltar

        const coincide = contenidoOriginal.toLowerCase().includes(texto);

        if (coincide) {
            consejo.style.display = "block";
            visibles++;

            // Resaltamos la palabra encontrada con <mark>
            if (texto.length > 0) {
                const regex = new RegExp("(" + texto + ")", "ig");
                consejo.innerHTML = contenidoOriginal.replace(regex, "<mark>$1</mark>");
            } else {
                consejo.innerHTML = contenidoOriginal;
            }

        } else {
            consejo.style.display = "none";
        }

    });

    // Mensaje de "sin resultados" y botón de limpiar
    sinResultados.classList.toggle("oculto", visibles !== 0);
    botonLimpiar.style.display = texto.length > 0 ? "block" : "none";

}

buscador.addEventListener("keyup", filtrarConsejos);

botonLimpiar.addEventListener("click", function () {
    buscador.value = "";
    filtrarConsejos();
    buscador.focus();
});


/* ============================================================
   6. QUIZ INTERACTIVO
   ============================================================ */

const preguntas = [
    {
        texto: "María le dice a su compañero: 'Necesito que terminemos el informe hoy antes de las 5pm, ¿podemos revisarlo juntos a las 3pm?'. ¿Qué tipo de comunicación es?",
        opciones: ["Comunicación efectiva", "Comunicación agresiva", "Comunicación pasiva"],
        correcta: 0
    },
    {
        texto: "Decir 'Entiendo tu punto, pero yo no estoy de acuerdo y prefiero hacerlo de esta manera' es un ejemplo de:",
        opciones: ["Comunicación pasiva", "Comunicación asertiva", "Falta de comunicación"],
        correcta: 1
    },
    {
        texto: "¿Cuál de estas NO es una característica de la comunicación asertiva?",
        opciones: ["Respeto mutuo", "Imponer tu opinión sin escuchar", "Honestidad"],
        correcta: 1
    },
    {
        texto: "La escucha activa y la retroalimentación pertenecen principalmente a:",
        opciones: ["Comunicación efectiva", "Comunicación asertiva", "Ambas por igual"],
        correcta: 0
    },
    {
        texto: "Si evitas expresar tu opinión por miedo al conflicto, tu comunicación es:",
        opciones: ["Asertiva", "Pasiva", "Efectiva"],
        correcta: 1
    }
];

let preguntaActual = 0;
let respuestasUsuario = new Array(preguntas.length).fill(null);

const quizContenedor = document.getElementById("quizContenedor");
const quizAnterior = document.getElementById("quizAnterior");
const quizSiguiente = document.getElementById("quizSiguiente");
const quizProgreso = document.getElementById("quizProgreso");
const quizActualSpan = document.getElementById("quizActual");
const quizTotalSpan = document.getElementById("quizTotal");
const quizResultado = document.getElementById("quizResultado");
const quizResultadoTitulo = document.getElementById("quizResultadoTitulo");
const quizResultadoTexto = document.getElementById("quizResultadoTexto");
const quizReiniciar = document.getElementById("quizReiniciar");
const quizNavegacion = document.querySelector(".quiz-navegacion");

quizTotalSpan.textContent = preguntas.length;

function pintarPregunta() {

    const p = preguntas[preguntaActual];

    let html = '<div class="pregunta"><h3>' + p.texto + '</h3><ul class="opciones">';

    p.opciones.forEach(function (opcionTexto, indice) {

        const id = "pregunta" + preguntaActual + "opcion" + indice;
        const marcada = respuestasUsuario[preguntaActual] === indice ? "checked" : "";

        html += `
            <li class="opcion">
                <input type="radio" name="pregunta${preguntaActual}" id="${id}" value="${indice}" ${marcada}>
                <label for="${id}">${opcionTexto}</label>
            </li>
        `;

    });

    html += "</ul></div>";

    quizContenedor.innerHTML = html;

    // Guardamos la respuesta elegida cada vez que el usuario hace clic
    quizContenedor.querySelectorAll('input[type="radio"]').forEach(function (input) {
        input.addEventListener("change", function () {
            respuestasUsuario[preguntaActual] = parseInt(input.value);
        });
    });

    // Actualizamos contador y barra de progreso
    quizActualSpan.textContent = preguntaActual + 1;
    quizProgreso.style.width = ((preguntaActual + 1) / preguntas.length) * 100 + "%";

    // Botones anterior/siguiente
    quizAnterior.disabled = preguntaActual === 0;
    quizSiguiente.textContent = preguntaActual === preguntas.length - 1 ? "Ver resultado" : "Siguiente";

}

quizSiguiente.addEventListener("click", function () {

    if (preguntaActual < preguntas.length - 1) {
        preguntaActual++;
        pintarPregunta();
    } else {
        mostrarResultado();
    }

});

quizAnterior.addEventListener("click", function () {

    if (preguntaActual > 0) {
        preguntaActual--;
        pintarPregunta();
    }

});

function mostrarResultado() {

    let aciertos = 0;

    preguntas.forEach(function (p, indice) {
        if (respuestasUsuario[indice] === p.correcta) {
            aciertos++;
        }
    });

    let mensaje = "";

    if (aciertos === preguntas.length) {
        mensaje = "¡Excelente! Dominas la diferencia entre comunicación efectiva y asertiva. 🏆";
    } else if (aciertos >= preguntas.length / 2) {
        mensaje = "¡Buen trabajo! Vas por buen camino, repasa un poco más los conceptos. 👍";
    } else {
        mensaje = "Puedes repasar las secciones de arriba y volver a intentarlo. ¡Tú puedes! 💪";
    }

    quizResultadoTitulo.textContent = "Obtuviste " + aciertos + " de " + preguntas.length + " correctas";
    quizResultadoTexto.textContent = mensaje;

    quizContenedor.classList.add("oculto");
    quizNavegacion.classList.add("oculto");
    document.querySelector(".quiz-barra").classList.add("oculto");
    document.querySelector(".quiz-contador").classList.add("oculto");
    quizResultado.classList.remove("oculto");

}

quizReiniciar.addEventListener("click", function () {

    preguntaActual = 0;
    respuestasUsuario = new Array(preguntas.length).fill(null);

    quizContenedor.classList.remove("oculto");
    quizNavegacion.classList.remove("oculto");
    document.querySelector(".quiz-barra").classList.remove("oculto");
    document.querySelector(".quiz-contador").classList.remove("oculto");
    quizResultado.classList.add("oculto");

    pintarPregunta();

});

// Pintamos la primera pregunta al cargar la página
pintarPregunta();


/* ============================================================
   7. FORMULARIO DE CONTACTO CON VALIDACIÓN
   ============================================================ */

const formulario = document.getElementById("formularioContacto");
const campoNombre = document.getElementById("nombre");
const campoEmail = document.getElementById("email");
const campoMensaje = document.getElementById("mensaje");
const confirmacion = document.getElementById("contactoConfirmacion");

function mostrarError(campo, spanId, mensaje) {
    campo.classList.add("campo-error");
    document.getElementById(spanId).textContent = mensaje;
}

function limpiarError(campo, spanId) {
    campo.classList.remove("campo-error");
    document.getElementById(spanId).textContent = "";
}

function validarFormulario() {

    let esValido = true;

    // Nombre: obligatorio, mínimo 3 caracteres
    if (campoNombre.value.trim().length < 3) {
        mostrarError(campoNombre, "errorNombre", "Escribe tu nombre completo (mínimo 3 letras).");
        esValido = false;
    } else {
        limpiarError(campoNombre, "errorNombre");
    }

    // Email: patrón básico de correo válido
    const patronEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!patronEmail.test(campoEmail.value.trim())) {
        mostrarError(campoEmail, "errorEmail", "Ingresa un correo electrónico válido.");
        esValido = false;
    } else {
        limpiarError(campoEmail, "errorEmail");
    }

    // Mensaje: obligatorio, mínimo 10 caracteres
    if (campoMensaje.value.trim().length < 10) {
        mostrarError(campoMensaje, "errorMensaje", "Cuéntanos un poco más (mínimo 10 caracteres).");
        esValido = false;
    } else {
        limpiarError(campoMensaje, "errorMensaje");
    }

    return esValido;

}

formulario.addEventListener("submit", function (evento) {

    evento.preventDefault(); // evitamos que la página se recargue

    if (validarFormulario()) {

        // Aquí, en un proyecto real, se enviarían los datos a un backend
        // o a un servicio como Formspree / EmailJS con fetch().
        // Por ahora simulamos el envío mostrando un mensaje de éxito:

        confirmacion.classList.remove("oculto");
        formulario.reset();

        setTimeout(function () {
            confirmacion.classList.add("oculto");
        }, 5000);

    }

});

// Quita el mensaje de error apenas el usuario empieza a corregir
[campoNombre, campoEmail, campoMensaje].forEach(function (campo) {
    campo.addEventListener("input", function () {
        if (campo.classList.contains("campo-error")) {
            campo.classList.remove("campo-error");
        }
    });
});