/* ---------- MAPA ----------
   El mapa de Girardot se muestra con un iframe de Google Maps
   sin necesidad de clave de API (ver Localizate.html), así que
   no requiere JavaScript adicional. Los puntos turísticos se
   listan como enlaces directos a Google Maps (ver .puntos-lista).
------------------------------------------------------------- */

/* ---------- SELECTOR DE ESTRELLAS INTERACTIVO ---------- */
function initEstrellasPicker() {
  const botones = document.querySelectorAll(".estrella");
  if (!botones.length) return;

  const inputOculto = document.getElementById("estrellas");
  const textoValor = document.getElementById("estrellas-valor-texto");
  const etiquetas = ["Sin calificar", "Muy malo", "Malo", "Regular", "Bueno", "¡Excelente!"];
  let seleccion = 0;

  function pintar(hasta) {
    botones.forEach((btn) => {
      const valor = Number(btn.dataset.valor);
      btn.classList.toggle("activa", valor <= hasta);
      btn.setAttribute("aria-checked", valor === seleccion ? "true" : "false");
    });
    textoValor.textContent = etiquetas[hasta] || "Sin calificar";
  }

  botones.forEach((btn) => {
    const valor = Number(btn.dataset.valor);

    btn.addEventListener("mouseenter", () => pintar(valor));
    btn.addEventListener("focus", () => pintar(valor));

    btn.addEventListener("click", () => {
      seleccion = valor;
      inputOculto.value = String(valor);
      pintar(valor);
    });
  });

  const contenedor = document.querySelector(".estrellas-picker");
  contenedor.addEventListener("mouseleave", () => pintar(seleccion));
}

function contienePalabrasProhibidas(texto) {
  const malasPalabras = ["mierda", "puta", "estúpido", "imbécil", "idiota", "carajo"];
  const expresionInvalida = /[^a-zA-Z0-9áéíóúÁÉÍÓÚñÑ,.!¡¿? \n]/g;

  const textoLimpio = texto.toLowerCase();
  return malasPalabras.some(p => textoLimpio.includes(p)) || expresionInvalida.test(texto);
}

function obtenerComentarios() {
  const guardados = localStorage.getItem("comentarios");
  return guardados ? JSON.parse(guardados) : [];
}

function guardarComentarios(comentarios) {
  localStorage.setItem("comentarios", JSON.stringify(comentarios));
}

function eliminarComentario(index) {
  const userToken = sessionStorage.getItem("adminToken");
  if (userToken !== "soyadmin") {
    mostrarMensaje("Solo el administrador puede eliminar comentarios.", false);
    return;
  }
  const comentarios = obtenerComentarios();
  comentarios.splice(index, 1);
  guardarComentarios(comentarios);
  cargarComentarios();
}

function iniciales(nombre) {
  return nombre
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p.charAt(0).toUpperCase())
    .join("");
}

function estrellasTexto(cantidad) {
  const n = Number(cantidad) || 0;
  return "★".repeat(n) + "☆".repeat(5 - n);
}

function cargarComentarios() {
  const container = document.getElementById("comentarios-container");
  container.innerHTML = "";
  const comentarios = obtenerComentarios();
  const userToken = sessionStorage.getItem("adminToken");

  if (!comentarios.length) {
    container.innerHTML = `<p class="comentarios-vacio">Aún no hay comentarios. ¡Sé el primero en compartir tu experiencia!</p>`;
  } else {
    comentarios.forEach((c, index) => {
      const div = document.createElement("div");
      div.className = "comentario";
      div.innerHTML = `
        <div class="comentario-top">
          <div class="comentario-avatar">${iniciales(c.nombre)}</div>
          <span class="comentario-nombre">${c.nombre}</span>
          <span class="comentario-estrellas">${estrellasTexto(c.estrellas)}</span>
        </div>
        <p class="comentario-texto">${c.texto}</p>
        ${userToken === "soyadmin" ? `<button class="eliminar-btn" onclick="eliminarComentario(${index})">Eliminar</button>` : ""}
      `;
      container.appendChild(div);
    });
  }

  const adminMensaje = document.getElementById("admin-bienvenida");
  if (userToken === "soyadmin") {
    adminMensaje.style.display = "block";
  } else {
    adminMensaje.style.display = "none";
  }
}

function mostrarMensaje(texto, exito = true) {
  const mensaje = document.createElement("div");
  mensaje.textContent = texto;
  mensaje.style.position = "fixed";
  mensaje.style.top = "20px";
  mensaje.style.left = "50%";
  mensaje.style.transform = "translateX(-50%)";
  mensaje.style.background = exito ? "#00713d" : "#b60000";
  mensaje.style.color = "white";
  mensaje.style.padding = "10px 20px";
  mensaje.style.borderRadius = "8px";
  mensaje.style.boxShadow = "0 2px 6px rgba(0,0,0,0.3)";
  mensaje.style.zIndex = 1500;
  mensaje.style.transition = "opacity 0.5s ease";

  document.body.appendChild(mensaje);
  setTimeout(() => {
    mensaje.style.opacity = 0;
    setTimeout(() => document.body.removeChild(mensaje), 500);
  }, 2200);
}

/* ---------- MODAL DE ADMINISTRADOR ---------- */
function abrirModalAdmin() {
  document.getElementById("admin-modal-overlay").classList.add("active");
}

function cerrarModalAdmin() {
  document.getElementById("admin-modal-overlay").classList.remove("active");
}

document.addEventListener("DOMContentLoaded", () => {
  // Quitar admin al recargar
  sessionStorage.removeItem("adminToken");

  cargarComentarios();
  initEstrellasPicker();

  const form = document.getElementById("comentario-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById("nombre").value.trim();
    const comentario = document.getElementById("comentario").value.trim();
    const estrellas = document.getElementById("estrellas").value;
    const mensajeError = document.getElementById("mensaje-error");

    if (!nombre || !comentario || !estrellas) {
      mensajeError.textContent = "Todos los campos son obligatorios.";
      return;
    }

    if (contienePalabrasProhibidas(comentario)) {
      mensajeError.textContent = "El comentario contiene palabras no permitidas.";
      return;
    }

    const comentarios = obtenerComentarios();
    comentarios.push({ nombre, texto: comentario, estrellas });
    guardarComentarios(comentarios);
    cargarComentarios();
    form.reset();
    document.getElementById("estrellas").value = "";
    document.querySelectorAll(".estrella").forEach((b) => b.classList.remove("activa"));
    document.getElementById("estrellas-valor-texto").textContent = "Sin calificar";
    mensajeError.textContent = "";
    mostrarMensaje("¡Gracias por tu comentario!", true);
  });

  // Botón flotante que abre el modal de admin
  const adminOpenBtn = document.getElementById("admin-open-btn");
  const adminCloseBtn = document.getElementById("admin-close-btn");
  const adminOverlay = document.getElementById("admin-modal-overlay");

  adminOpenBtn.addEventListener("click", abrirModalAdmin);
  adminCloseBtn.addEventListener("click", cerrarModalAdmin);
  adminOverlay.addEventListener("click", (e) => {
    if (e.target === adminOverlay) cerrarModalAdmin();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") cerrarModalAdmin();
  });

  const loginForm = document.getElementById("admin-login-form");
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const clave = document.getElementById("clave-admin").value;
    if (clave === "GTTURISMOGT") {
      sessionStorage.setItem("adminToken", "soyadmin");
      mostrarMensaje("Contraseña correcta. Bienvenido administrador.", true);
      cerrarModalAdmin();
      loginForm.reset();
      cargarComentarios();
    } else {
      mostrarMensaje("Contraseña incorrecta.", false);
    }
  });
});
