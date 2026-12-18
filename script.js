/* ===== Datos de proyectos (reemplaza los enlaces por los de tu GitHub) ===== */
const proyectos = [
  {
    titulo: "Tienda Xiaomi",
    descripcion: "Sitio de productos tecnológicos con CRUD conectado a MockAPI.",
    categoria: "web",
    icono: "🛒",
    tags: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    enlace: "https://github.com/Dylan-bye/tienda-xiaomi"
  },
  {
    titulo: "Buscador API Supercell",
    descripcion: "Buscador de personajes con paginación y detalle, consumiendo una API pública.",
    categoria: "api",
    icono: "🔎",
    tags: ["JavaScript", "Fetch", "API"],
    enlace: "https://github.com/Dylan-bye/supercell-api"
  },
  {
    titulo: "Réplica de página Arch Linux",
    descripcion: "Práctica de réplica de una página web usando solo HTML y CSS.",
    categoria: "web",
    icono: "🐧",
    tags: ["HTML", "CSS"],
    enlace: "https://github.com/Dylan-bye/practica4-archlinux"
  },
  {
    titulo: "Ping Pong",
    descripcion: "Juego para dos jugadores con teclado (W/S y flechas) hasta 5 puntos.",
    categoria: "juego",
    icono: "🏓",
    tags: ["HTML", "CSS", "JavaScript", "Canvas"],
    enlace: "https://github.com/Dylan-bye/ping-pong"
  }
];

/* ===== Utilidades ===== */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

/* ===== Menú hamburguesa ===== */
const navToggle = $("#navToggle");
const navMenu = $("#navMenu");
navToggle.addEventListener("click", () => {
  const abierto = navMenu.classList.toggle("open");
  navToggle.classList.toggle("open", abierto);
  navToggle.setAttribute("aria-expanded", abierto);
});
$$("#navMenu a").forEach((a) =>
  a.addEventListener("click", () => {
    navMenu.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", false);
  })
);

/* ===== Tema claro / oscuro (se recuerda con localStorage) ===== */
const themeBtn = $("#themeBtn");
function aplicarTema(tema) {
  document.documentElement.setAttribute("data-theme", tema);
  themeBtn.textContent = tema === "dark" ? "☀️" : "🌙";
}
const temaGuardado = localStorage.getItem("tema");
aplicarTema(
  temaGuardado || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
);
themeBtn.addEventListener("click", () => {
  const nuevo = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  aplicarTema(nuevo);
  localStorage.setItem("tema", nuevo);
});

/* ===== Texto que cambia en el inicio ===== */
const frases = ["Desarrollo web", "Redes", "Programación"];
let f = 0, c = 0, borrando = false;
function escribir() {
  const frase = frases[f];
  $("#typed").textContent = frase.slice(0, c);
  if (!borrando && c < frase.length) { c++; setTimeout(escribir, 110); }
  else if (!borrando) { borrando = true; setTimeout(escribir, 1200); }
  else if (c > 0) { c--; setTimeout(escribir, 60); }
  else { borrando = false; f = (f + 1) % frases.length; setTimeout(escribir, 300); }
}
escribir();

/* ===== Proyectos: render y filtros ===== */
const contenedor = $("#projects");
function mostrarProyectos(filtro) {
  const lista = filtro === "todos" ? proyectos : proyectos.filter((p) => p.categoria === filtro);
  contenedor.innerHTML = lista.map((p) => `
    <article class="card">
      <div class="card__thumb" aria-hidden="true">${p.icono}</div>
      <div class="card__body">
        <h3>${p.titulo}</h3>
        <p>${p.descripcion}</p>
        <div class="tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
        <a class="card__link" href="${p.enlace}" target="_blank" rel="noopener">Ver en GitHub →</a>
      </div>
    </article>`).join("");
  $("#empty").hidden = lista.length > 0;
}
$$(".filter").forEach((btn) =>
  btn.addEventListener("click", () => {
    $$(".filter").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    mostrarProyectos(btn.dataset.filter);
  })
);
mostrarProyectos("todos");

/* ===== Animaciones al hacer scroll (barras y contadores) ===== */
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((e) => {
    if (!e.isIntersecting) return;
    if (e.target.classList.contains("skill__fill")) {
      e.target.style.width = e.target.dataset.level + "%";
    }
    if (e.target.dataset.count) {
      const meta = +e.target.dataset.count;
      let n = 0;
      const t = setInterval(() => {
        n++;
        e.target.textContent = n;
        if (n >= meta) clearInterval(t);
      }, 300);
    }
    observador.unobserve(e.target);
  });
}, { threshold: 0.4 });
$$(".skill__fill, [data-count]").forEach((el) => observador.observe(el));

/* ===== Validación del formulario ===== */
const form = $("#contactForm");
function marcar(idCampo, idError, mensaje) {
  const campo = $("#" + idCampo).parentElement;
  $("#" + idError).textContent = mensaje;
  campo.classList.toggle("invalid", mensaje !== "");
  return mensaje === "";
}
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = $("#nombre").value.trim();
  const correo = $("#correo").value.trim();
  const mensaje = $("#mensaje").value.trim();
  const reCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const okNombre = marcar("nombre", "errNombre", nombre.length < 3 ? "Escribe al menos 3 caracteres." : "");
  const okCorreo = marcar("correo", "errCorreo", !reCorreo.test(correo) ? "Ingresa un correo válido." : "");
  const okMensaje = marcar("mensaje", "errMensaje", mensaje.length < 10 ? "El mensaje debe tener al menos 10 caracteres." : "");

  const exito = $("#success");
  if (okNombre && okCorreo && okMensaje) {
    exito.hidden = false;
    form.reset();
    setTimeout(() => (exito.hidden = true), 4000);
  } else {
    exito.hidden = true;
  }
});

/* ===== Botón volver arriba y año del footer ===== */
const toTop = $("#toTop");
window.addEventListener("scroll", () => { toTop.hidden = window.scrollY < 400; });
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
$("#year").textContent = new Date().getFullYear();