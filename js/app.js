// 1. Prueba de conexión
console.log("app.js conectado");

// 3. Saludo según la hora
const hora = new Date().getHours();
let saludo = "Buenas noches";
if (hora >= 5 && hora < 12) {
    saludo = "Buenos días";
} else if (hora >= 12 && hora < 19) {
    saludo = "Buenas tardes";
}
const mensaje = `${saludo}, gracias por tu visita`;
document.querySelector("#saludo").textContent = mensaje;

// 4. Modo oscuro (se mantiene al recargar)
const botonTema = document.querySelector("#boton-tema");

if (localStorage.getItem("tema") === "oscuro") {
    document.body.classList.add("oscuro");
    botonTema.textContent = "Modo claro";
}

botonTema.addEventListener("click", function () {
    document.body.classList.toggle("oscuro");
    if (document.body.classList.contains("oscuro")) {
        botonTema.textContent = "Modo claro";
        localStorage.setItem("tema", "oscuro");
    } else {
        botonTema.textContent = "Modo oscuro";
        localStorage.setItem("tema", "claro");
    }
});

// 5. Botón Leer más / Leer menos
const botonLeerMas = document.querySelector("#leer-mas");
const parrafoExtra = document.querySelector(".extra");

botonLeerMas.addEventListener("click", function () {
    parrafoExtra.classList.toggle("oculto");
    if (parrafoExtra.classList.contains("oculto")) {
        botonLeerMas.textContent = "Leer más";
    } else {
        botonLeerMas.textContent = "Leer menos";
    }
});

// 6. Servicios dinámicos
const servicios = [
    {
        titulo: "Diseño web",
        texto: "Creación de páginas web sencillas utilizando HTML y CSS."
    },
    {
        titulo: "Desarrollo web",
        texto: "Organización de contenido y personalización de sitios web."
    },
    {
        titulo: "Programación básica",
        texto: "Desarrollo de pequeños programas utilizando Python."
    }
];

function crearServicio(servicio) {
    return `
        <article class="mini-tarjeta">
            <h3>${servicio.titulo}</h3>
            <p>${servicio.texto}</p>
        </article>
    `;
}

const listaServicios = document.querySelector("#servicios-lista");
for (const servicio of servicios) {
    listaServicios.innerHTML += crearServicio(servicio);
}

// 7. Formulario de contacto, contador y borrador
const formulario = document.querySelector("#formulario-contacto");
const inputNombre = document.querySelector("#nombre");
const inputCorreo = document.querySelector("#correo");
const inputMensaje = document.querySelector("#mensaje");
const contador = document.querySelector("#contador");

const errorNombre = document.querySelector("#error-nombre");
const errorCorreo = document.querySelector("#error-correo");
const errorMensaje = document.querySelector("#error-mensaje");
const mensajeExito = document.querySelector("#mensaje-exito");

function actualizarContador() {
    contador.textContent = `${inputMensaje.value.length} / 300`;
}

// Al cargar la página, si hay borrador, ponerlo en el campo y actualizar contador
const borradorGuardado = localStorage.getItem("borrador");
if (borradorGuardado !== null) {
    inputMensaje.value = borradorGuardado;
}
actualizarContador();

// En el evento input del mensaje, guardar texto con clave "borrador" y actualizar contador
inputMensaje.addEventListener("input", function () {
    actualizarContador();
    localStorage.setItem("borrador", inputMensaje.value);
});

// Envío del formulario
formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    errorNombre.textContent = "";
    errorCorreo.textContent = "";
    errorMensaje.textContent = "";
    mensajeExito.textContent = "";

    const nombre = inputNombre.value.trim();
    const correo = inputCorreo.value.trim();
    const textoMensaje = inputMensaje.value.trim();

    let hayErrores = false;

    if (nombre.length < 3) {
        errorNombre.textContent = "El nombre debe tener al menos 3 letras.";
        hayErrores = true;
    }

    if (!correo.includes("@") || !correo.includes(".")) {
        errorCorreo.textContent = "Ingresa un correo válido (con @ y punto).";
        hayErrores = true;
    }

    if (textoMensaje.length === 0) {
        errorMensaje.textContent = "Escribe un mensaje antes de enviar.";
        hayErrores = true;
    }

    if (!hayErrores) {
        mensajeExito.textContent = "¡Mensaje enviado correctamente!";
        formulario.reset();
        actualizarContador();
        localStorage.removeItem("borrador");
    }
});