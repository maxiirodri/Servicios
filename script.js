/* ===== CONFIGURACIÓN: editá solo esta parte ===== */
const WHATSAPP = "5493878416616"; // código de país + área + número, sin + ni espacios

// Productos, servicios y cursos. precio en pesos (número, sin puntos).
const CATALOGO = {
  productos: [
    { id: "duga", nombre: "Planchita duga", desc: "Planchita nueva", precio: 70000, img: "img/productos/duga.JPG" },
    { id: "bio", nombre: "Biotina", desc: "250 ml.", precio: 8000, img: "img/productos/biotina.JPG" },
    { id: "ali1", nombre: "Alisado Colageno", desc: "250 ml.", precio: 8000, img: "img/productos/nutricion1.JPG" },
    { id: "ali2", nombre: "Nutricion Biotina", desc: "250 ml.", precio: 8000, img: "img/productos/nutricion2.JPG" },
    { id: "ali3", nombre: "Nutricion Argan", desc: "250 ml.", precio: 8000, img: "img/productos/nutricion3.JPG" },
    { id: "ali4", nombre: "Alisado Desenrredante", desc: "250 ml.", precio: 8000, img: "img/productos/nutricion4.JPG" },
    { id: "ali5", nombre: "Nutricion Cereza", desc: "250 ml.", precio: 8000, img: "img/productos/nutricion5.JPG" },
    { id: "ali6", nombre: "Nutricion Palta", desc: "250 ml.", precio: 8000, img: "img/productos/nutricion6.JPG" },
    { id: "ali7", nombre: "Aceite de ARgan", desc: "100 ml.", precio: 8000, img: "img/productos/argan.JPG" },
    { id: "ali8", nombre: "Guantes de Nitrilo", desc: "100 unidades", precio: 13500, img: "img/productos/guantes.JPG" }
  ],
  servicios: [
    { id: "serv1", nombre: "Nutricion y alisado", desc: "Descripción del servicio.", img: "img/servicios/cursov.PNG" },
    { id: "serv2", nombre: "Nutricion y alisado", desc: "Descripción del servicio.", img: "img/servicios/curso2.PNG" },
    { id: "serv3", nombre: "Nutricion y alisado", desc: "Descripción del servicio.", img: "img/servicios/curso3.PNG" },
    { id: "serv4", nombre: "Nutricion y alisado", desc: "Descripción del servicio.", img: "img/servicios/curso4.PNG" }
  ],
  cursos: [
    { id: "curso1", nombre: "Curso 1", desc: "Alisado y Nutricion.", img: "img/servicios/curso6.PNG" },
    { id: "curso2", nombre: "Curso 2", desc: "Alisado y Nutricion.", img: "img/servicios/curso7.PNG" }
  ]
};
const MENU = [["Inicio", "index.html"], ["Productos", "productos.html"], ["Servicios", "servicios.html"], ["Cursos", "cursos.html"], ["Contacto", "#contacto"]];
/* ================================================= */

const $ = (s, r = document) => r.querySelector(s);
const pesos = n => "$" + n.toLocaleString("es-AR");
const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const ICONO_WPP = svg('<path d="M3 21l1.6-4.7A8.5 8.5 0 1 1 8 19.6L3 21z"/><path d="M9 9.5c.3 2 2.5 4.2 4.5 4.5l1.2-1.2-1.8-1-.8.6c-.8-.4-1.6-1.2-2-2l.6-.8-1-1.8z"/>');

/* ---- Carrito guardado en el navegador ---- */
let carrito = [];
try { carrito = JSON.parse(localStorage.getItem("carrito")) || []; } catch (e) {}
const guardar = () => { try { localStorage.setItem("carrito", JSON.stringify(carrito)); } catch (e) {} dibujarCarrito(); };
const total = () => carrito.reduce((t, i) => t + i.precio * i.cant, 0);

function agregar(p) {
  const ya = carrito.find(i => i.id === p.id);
  ya ? ya.cant++ : carrito.push({ id: p.id, nombre: p.nombre, desc: p.desc, precio: p.precio, cant: 1 });
  guardar();
  $("#carrito").classList.add("abierto");
}
function cambiar(id, d) {
  const i = carrito.find(x => x.id === id);
  if (!i) return;
  i.cant += d;
  if (i.cant <= 0) carrito = carrito.filter(x => x.id !== id);
  guardar();
}

function dibujarCarrito() {
  const n = carrito.reduce((t, i) => t + i.cant, 0);
  const b = $(".badge");
  b.textContent = n; b.dataset.n = n;
  $("#carrito-lista").innerHTML = carrito.length ? carrito.map(i => `
    <div class="item">
      <div><strong>${i.nombre}</strong><br><small>${i.desc}</small></div>
      <div>${pesos(i.precio * i.cant)}</div>
      <div class="item__cant">
        <button data-id="${i.id}" data-d="-1" aria-label="Quitar uno">−</button>
        <span>${i.cant}</span>
        <button data-id="${i.id}" data-d="1" aria-label="Sumar uno">+</button>
      </div>
    </div>`).join("") : '<p class="vacio">Tu carrito está vacío.</p>';
  $("#carrito-total").textContent = pesos(total());
  $("#carrito-pagar").hidden = !carrito.length;
  dibujarResumen();
}

/* ---- Header, carrito, footer y botón de WhatsApp (iguales en todas las páginas) ---- */
function armarPagina() {
  document.body.insertAdjacentHTML("afterbegin", `
  <header class="header">
    <h1 class="header__titulo"><a href="index.html"><img class="header__logo" src="ya.webp" alt="YaDash"></a></h1>
    <div class="header__acciones">
      <button class="icono-btn" id="btn-carrito" aria-label="Abrir carrito">
        ${svg('<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.4a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 7H6"/>')}
        <span class="badge" data-n="0"></span>
      </button>
      <button class="icono-btn" id="btn-menu" aria-label="Abrir menú" aria-expanded="false">
        ${svg('<path d="M4 6h16M4 12h16M4 18h16"/>')}
      </button>
    </div>
    <nav class="menu" id="menu" aria-label="Menú principal">
      ${MENU.map(([t, h]) => `<a href="${h}">${t}</a>`).join("")}
    </nav>
  </header>
  <aside class="carrito" id="carrito" aria-label="Carrito">
    <div class="carrito__cab"><h2>Tu carrito</h2><button class="icono-btn" id="cerrar-carrito" aria-label="Cerrar carrito">${svg('<path d="M6 6l12 12M18 6L6 18"/>')}</button></div>
    <div class="carrito__lista" id="carrito-lista"></div>
    <div class="carrito__pie">
      <p class="total"><span>Total</span><span id="carrito-total"></span></p>
      <a class="btn" id="carrito-pagar" href="pago.html">Continuar al pago</a>
    </div>
  </aside>`);

  document.body.insertAdjacentHTML("beforeend", `
  <footer class="footer" id="contacto">
    <div class="footer__contacto">
      <h2 class="footer__titulo">Contáctanos</h2>
      <nav class="redes" aria-label="Redes sociales">
        <a class="redes__enlace" href="https://www.facebook.com/profile.php?id=100086512656965">${svg('<path d="M15 3h-2a4 4 0 0 0-4 4v3H6v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2z"/>')}<span>Facebook</span></a>
        <a class="redes__enlace" href="https://wa.me/${WHATSAPP}" target="_blank" rel="noopener">${ICONO_WPP}<span>WhatsApp</span></a>
      </nav>
    </div>
  </footer>
  <a class="wpp" href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hola! Quiero hacer una consulta.")}" target="_blank" rel="noopener" aria-label="Escribinos por WhatsApp">${ICONO_WPP}</a>`);

  const menu = $("#menu"), btnMenu = $("#btn-menu"), panel = $("#carrito");
  btnMenu.onclick = () => btnMenu.setAttribute("aria-expanded", menu.classList.toggle("abierto"));
  menu.onclick = e => { if (e.target.closest("a")) menu.classList.remove("abierto"); };
  $("#btn-carrito").onclick = () => panel.classList.add("abierto");
  $("#cerrar-carrito").onclick = () => panel.classList.remove("abierto");
  document.addEventListener("keydown", e => { if (e.key === "Escape") { panel.classList.remove("abierto"); menu.classList.remove("abierto"); } });
  document.addEventListener("click", e => { if (!e.target.closest("#menu, #btn-menu")) menu.classList.remove("abierto"); });
  $("#carrito-lista").onclick = e => { const b = e.target.closest("button"); if (b) cambiar(b.dataset.id, +b.dataset.d); };
}

/* ---- Botón de cada tarjeta: productos suman al carrito; servicios y cursos consultan por WhatsApp ---- */
function accion(s, p) {
  if (s === "productos") {
    return `<p class="producto__precio">${pesos(p.precio)}</p>
        <button class="btn" data-id="${p.id}">Agregar al carrito</button>`;
  }
  const esServicio = s === "servicios";
  const msg = esServicio
    ? `Hola! Me gustaría saber el precio del servicio ${p.nombre}.`
    : `Hola! Me gustaría consultar por el curso ${p.nombre}.`;
  return `<a class="btn" href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">${esServicio ? "Consultar precio" : "Consultar curso"}</a>`;
}

/* ---- Listado de productos / servicios / cursos ---- */
function dibujarCatalogo() {
  const main = $("main[data-seccion]");
  if (!main) return;
  const s = main.dataset.seccion;
  main.innerHTML = `<h2 class="seccion__titulo">${s[0].toUpperCase() + s.slice(1)}</h2>` + CATALOGO[s].map(p => `
    <article class="producto">
      <img class="producto__img" src="${p.img}" alt="${p.nombre} ${p.desc}" loading="lazy">
      <div class="producto__texto">
        <h3 class="producto__titulo">${p.nombre}</h3>
        <p class="producto__descripcion">${p.desc}</p>
        ${accion(s, p)}
      </div>
    </article>`).join("");
  main.onclick = e => {
    const b = e.target.closest("button[data-id]");
    if (b) agregar(CATALOGO[s].find(p => p.id === b.dataset.id));
  };
}

/* ---- Página de pago ---- */
function dibujarResumen() {
  const r = $("#resumen");
  if (!r) return;
  r.innerHTML = carrito.length
    ? carrito.map(i => `<p class="total"><span>${i.cant} × ${i.nombre} <small>${i.desc}</small></span><span>${pesos(i.precio * i.cant)}</span></p>`).join("")
      + `<hr><p class="total"><span>Total</span><span>${pesos(total())}</span></p>`
    : '<p class="vacio">No hay productos. <a href="productos.html">Ver productos</a></p>';
}

function prepararPago() {
  const form = $("#form-pedido");
  if (!form) return;
  $("#copiar-cvu").onclick = e => {
    navigator.clipboard?.writeText($("#cvu").textContent.trim());
    e.target.textContent = "CVU copiado";
  };
  form.onsubmit = e => {
    e.preventDefault();
    if (!carrito.length) { alert("Tu carrito está vacío."); return; }
    const d = new FormData(form);
    const lineas = carrito.map(i => `• ${i.cant} × ${i.nombre} ${i.desc} — ${pesos(i.precio * i.cant)}`).join("\n");
    const msg = `Hola! Quiero hacer este pedido:\n${lineas}\n\nTotal: ${pesos(total())}\n\nNombre: ${d.get("nombre")}\nTeléfono: ${d.get("telefono")}\nEntrega: ${d.get("nota") || "-"}\n\nTe mando el comprobante de la transferencia por acá.`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
  };
}

armarPagina();
dibujarCatalogo();
prepararPago();
dibujarCarrito();
