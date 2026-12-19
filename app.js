/* ===== CONFIGURACIÓN: editá estos datos ===== */
const CONFIG = {
  whatsapp: "5491138150932", // ← tu número: código de país + área + número, sin "+", espacios ni el 15
  whatsappMsg: "¡Hola, Matías! Vi tu web y quiero consultarte por un evento.\nTipo de evento: \nFecha: \nLugar: ",
  instagram: "enfo_cando",
};

/* Series: carpeta en img/, título, año, foto de portada, tamaños [archivo, ancho, alto] */
const SERIES = [
  { id: "maraton", title: "Maratón de Buenos Aires", year: "2026", cover: "12.jpg",
    photos: [["01.jpg",4616,3077],["02.jpg",5088,3392],["03.jpg",6192,4128],["04.jpg",6192,4128],["05.jpg",5987,3991],["06.jpg",6192,4128],["07.jpg",6192,4128],["08.jpg",4642,3095],["09.jpg",5658,3772],["10.jpg",5863,3909],["11.jpg",5845,3897],["12.jpg",6192,4128],["13.jpg",6192,4128],["14.jpg",4918,3279],["15.jpg",5408,3605],["16.jpg",5898,3932],["17.jpg",6192,4128]] },
  { id: "3bound", title: "3Bound — Estadio Obras", year: "2026", cover: "01.jpg",
    photos: [["01.jpg",3199,4798],["02.jpg",2645,3967],["03.jpg",3455,5183],["04.jpg",3538,5307],["05.jpg",3165,4748],["06.jpg",1847,2770],["07.jpg",2545,3818],["08.jpg",1349,2023],["09.jpg",3807,5710],["10.jpg",3353,5030],["11.jpg",4128,6192],["12.jpg",2427,3641],["13.jpg",5680,3787],["14.jpg",6192,4128],["15.jpg",2238,1492],["16.jpg",4128,2752],["17.jpg",1564,1043],["18.jpg",5924,3949]] },
  { id: "jag", title: "JAG Torneo Mixto", year: "2026", cover: "19.jpg",
    photos: [["01.jpg",2000,1333],["02.jpg",2000,1333],["03.jpg",1333,1666],["04.jpg",2000,1333],["05.jpg",1333,2000],["06.jpg",2000,1333],["07.jpg",2000,1333],["08.jpg",2000,1333],["09.jpg",1600,2000],["10.jpg",1600,2000],["11.jpg",1600,2000],["12.jpg",1600,2000],["13.jpg",1600,2000],["14.jpg",1600,2000],["15.jpg",1600,2000],["16.jpg",2000,1333],["17.jpg",1600,2000],["18.jpg",1600,2000],["19.jpg",2000,1333],["20.jpg",1600,2000],["21.jpg",2000,1333],["22.jpg",1600,2000],["23.jpg",2000,1333]] },
  { id: "vlack", title: "Academia Vlack", year: "2026", cover: "01.jpg",
    photos: [["01.jpg",6192,4128],["02.jpg",6192,4128],["03.jpg",4128,6192],["04.jpg",4128,6192],["05.jpg",3156,4734],["06.jpg",3931,5897],["07.jpg",4128,6192],["08.jpg",3890,5835],["09.jpg",6192,4128],["10.jpg",6192,4128],["11.jpg",5870,3913],["12.jpg",5870,3913],["13.jpg",6192,4128],["14.jpg",2925,4387],["15.jpg",5567,3711]] },
];
/* ============================================ */

const $ = (s) => document.querySelector(s);
const waUrl = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.whatsappMsg)}`;
$("#wa-btn").href = waUrl;
$("#dock-wa").href = waUrl;
$("#ig-btn").href = `https://instagram.com/${CONFIG.instagram}`;
$("#ig-label").textContent = "@" + CONFIG.instagram;
$("#year").textContent = new Date().getFullYear();

/* Resumen: las 20 mejores, en este orden [serie, archivo] */
const RESUMEN = [
  ["3bound","14.jpg"],["maraton","03.jpg"],["jag","08.jpg"],["3bound","15.jpg"],["vlack","13.jpg"],
  ["maraton","07.jpg"],["3bound","17.jpg"],["jag","06.jpg"],["maraton","10.jpg"],["3bound","16.jpg"],
  ["jag","23.jpg"],["vlack","09.jpg"],["maraton","06.jpg"],["3bound","13.jpg"],["jag","16.jpg"],
  ["maraton","17.jpg"],["3bound","05.jpg"],["jag","04.jpg"],["3bound","06.jpg"],["vlack","15.jpg"],
];

/* Lista plana de fotos en el orden mostrado */
let current = "all";
let list = [];
const all = () =>
  SERIES.flatMap((s) => s.photos.map(([f, w, h]) => ({ s, f, w, h })));

/* Portadas de series */
const seriesEl = $("#series");
SERIES.forEach((s) => {
  const b = document.createElement("button");
  b.className = "s-card";
  b.dataset.id = s.id;
  b.innerHTML = `<img src="img/${s.id}/thumb/${s.cover}" alt="${s.title}" loading="lazy"><div class="s-txt"><b>${s.title}</b><span>${s.photos.length} fotos, ${s.year}</span></div>`;
  b.onclick = () => { setFilter(current === s.id ? "all" : s.id); $("#filters").scrollIntoView({ behavior: "smooth", block: "start" }); };
  seriesEl.appendChild(b);
});

/* Filtros */
const filtersEl = $("#filters");
const total = SERIES.reduce((n, s) => n + s.photos.length, 0);
[{ id: "all", title: "Resumen", n: RESUMEN.length }, ...SERIES.map((s) => ({ id: s.id, title: s.title, n: s.photos.length }))].forEach((o) => {
  const c = document.createElement("button");
  c.className = "chip";
  c.dataset.id = o.id;
  c.innerHTML = `${o.title}<sup>${o.n}</sup>`;
  c.onclick = () => setFilter(o.id);
  filtersEl.appendChild(c);
});

/* Grilla */
const grid = $("#grid");
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { rootMargin: "0px 0px -40px 0px" });

function setFilter(id) {
  current = id;
  document.querySelectorAll(".chip").forEach((c) => c.classList.toggle("on", c.dataset.id === id));
  document.querySelectorAll(".s-card").forEach((c) => c.classList.toggle("on", c.dataset.id === id));
  list = id === "all" ? resumen() : all().filter((p) => p.s.id === id);
  grid.innerHTML = "";
  list.forEach((p, i) => {
    const d = document.createElement("div");
    d.className = "ph";
    d.style.transitionDelay = `${(i % 6) * 0.05}s`;
    const img = new Image();
    img.loading = "lazy";
    img.decoding = "async";
    img.width = p.w; img.height = p.h;
    img.alt = `${p.s.title}, foto ${i + 1}`;
    img.onload = () => img.classList.add("ld");
    img.src = `img/${p.s.id}/thumb/${p.f}`;
    d.appendChild(img);
    if (id === "all") d.insertAdjacentHTML("beforeend", `<span class="tag">${p.s.title}</span>`);
    d.onclick = () => openLb(i);
    grid.appendChild(d);
    io.observe(d);
  });
}

/* Resumen: selección curada */
function resumen() {
  const ph = all();
  return RESUMEN.map(([sid, f]) => ph.find((p) => p.s.id === sid && p.f === f)).filter(Boolean);
}

/* Lightbox */
const lb = $("#lb"), lbImg = $("#lb-img"), lbCap = $("#lb-cap");
let idx = 0;
function show(i) {
  idx = (i + list.length) % list.length;
  const p = list[idx];
  lbImg.style.opacity = 0;
  const pre = new Image();
  pre.onload = () => { lbImg.src = pre.src; lbImg.style.opacity = 1; };
  pre.src = `img/${p.s.id}/full/${p.f}`;
  lbImg.alt = p.s.title;
  lbCap.innerHTML = `<b>${p.s.title}</b>${idx + 1} / ${list.length}`;
  // precarga la siguiente
  const n = list[(idx + 1) % list.length];
  new Image().src = `img/${n.s.id}/full/${n.f}`;
}
function openLb(i) { show(i); lb.classList.add("open"); lb.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; }
function closeLb() { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; }
$("#lb-x").onclick = closeLb;
$("#lb-prev").onclick = (e) => { e.stopPropagation(); show(idx - 1); };
$("#lb-next").onclick = (e) => { e.stopPropagation(); show(idx + 1); };
lb.onclick = (e) => { if (e.target === lb) closeLb(); };
addEventListener("keydown", (e) => {
  if (!lb.classList.contains("open")) return;
  if (e.key === "Escape") closeLb();
  if (e.key === "ArrowRight") show(idx + 1);
  if (e.key === "ArrowLeft") show(idx - 1);
});
let tx = null;
lb.addEventListener("touchstart", (e) => { tx = e.touches[0].clientX; }, { passive: true });
lb.addEventListener("touchend", (e) => {
  if (tx === null) return;
  const dx = e.changedTouches[0].clientX - tx;
  if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
  tx = null;
});

/* Pestaña activa del dock según la sección visible */
const tabs = document.querySelectorAll(".tab");
const secIo = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting && !navLock) tabs.forEach((t) => t.classList.toggle("on", t.dataset.sec === e.target.id));
  });
}, { rootMargin: "-45% 0px -45% 0px" });
["trabajos", "sobre-mi", "contacto"].forEach((id) => secIo.observe(document.getElementById(id)));
/* Al tocar una pestaña: muestra su nombre al instante y baja a la sección */
let navLock = false;
tabs.forEach((t) => t.addEventListener("click", () => {
  tabs.forEach((x) => x.classList.toggle("on", x === t));
  navLock = true; clearTimeout(t._lk); t._lk = setTimeout(() => (navLock = false), 1200);
}));
$("#inicio") && new IntersectionObserver(([e]) => { if (e.isIntersecting && !navLock) tabs.forEach((t) => t.classList.remove("on")); }, { threshold: 0.6 }).observe($("#inicio"));

setFilter("all");

/* Logotipo animado. Probar estilos con ?logo=a (Rec), ?logo=b (Enfoque) o ?logo=c (Barrido) */
const LOGO_STYLE = "c";
(() => {
  const el = $("#logo"); if (!el) return;
  const q = new URLSearchParams(location.search).get("logo");
  const style = /^[abc]$/.test(q || "") ? q : LOGO_STYLE;
  const chars = [..."@enfo_cando"];
  el.innerHTML = chars.map((c, i) => `<span aria-hidden="true" style="--i:${i}"${c === "_" ? ' class="u"' : ""}>${c}</span>`).join("");
  el.classList.add("logo-" + style);
  const spans = [...el.children];
  if (style === "b") {
    const again = () => { el.classList.remove("refocus"); void el.offsetWidth; el.classList.add("refocus"); };
    el.addEventListener("mouseenter", again);
    el.addEventListener("click", again);
  }
  if (style === "c") {
    let tick = false;
    const paint = () => {
      tick = false;
      const range = Math.max(240, innerHeight * 0.45);
      const p = Math.min(1, Math.max(0, scrollY / range));
      const pos = p * (spans.length + 1) - 1; // la luz entra por la izquierda y sale por la derecha
      spans.forEach((s, i) => {
        if (s.classList.contains("u")) return;
        const d = Math.abs(i - pos);
        s.classList.toggle("hot", p > 0 && p < 1 && d < 0.8);
        s.classList.toggle("warm", p > 0 && p < 1 && d >= 0.8 && d < 1.8);
      });
    };
    addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(paint); } }, { passive: true });
    paint();
  }
})();

/* Desenfoque al bajar: lo que va quedando arriba se desenfoca de a poco */
const BLUR_SEL = ".hero-img, .hero-txt, .sec-head, .series .s-card, .grid .ph, .about-img, .about-txt > :not(.services), .services li, .contact > :not(.contact-bg), .foot";
const BLUR_MAX = 14; // px
const blurOk = !matchMedia("(prefers-reduced-motion: reduce)").matches;
let blurTick = false;
function applyBlur() {
  blurTick = false;
  const vh = innerHeight, line = 0;
  document.querySelectorAll(BLUR_SEL).forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.top > line) { if (el._bl) { el.style.filter = ""; el._bl = 0; } return; }
    const span = Math.max(120, Math.min(r.height, vh * 0.6));
    const p = Math.min(1, (line - r.top) / span);
    const b = Math.round(Math.pow(p, 1.4) * BLUR_MAX * 10) / 10;
    if (b !== el._bl) { el.style.filter = b ? `blur(${b}px)` : ""; el._bl = b; }
  });
}
if (blurOk) {
  const req = () => { if (!blurTick) { blurTick = true; requestAnimationFrame(applyBlur); } };
  addEventListener("scroll", req, { passive: true });
  addEventListener("resize", req);
  req();
}

