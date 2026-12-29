// ConstruSur · Contenidos Diciembre–Enero (versión final)
// Genera las láminas en 1080×1350 (4:5): PNG para las estáticas y MP4 para las de video.
// Uso, desde la raíz del repo:  node contenido/dic-ene/_fuente/generar.js
const { chromium } = require("playwright");
const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(__dirname, "img");
const IMG = "file://" + SRC + "/";
const VIDEO = path.resolve(__dirname, "../../../public/video/obra-dron.mp4");
const LOGO = fs
  .readFileSync(path.resolve(__dirname, "../../../public/brand/construsur-logo.svg"), "utf8")
  .replace(/fill="#ffffff"/, 'fill="currentColor"')
  .replace("<svg ", '<svg class="mark" ');

const C = { black: "#121010", card: "#2a1f18", line: "#6b4a32", soft: "#c9b3a1", orange: "#e0925f", oink: "#9a4e2e", cream: "#f4f0e8", white: "#ffffff" };
const W = 1080, H = 1350;

const CSS = `
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:${W}px;height:${H}px;overflow:hidden;background:transparent}
body{font-family:Inter,Arial,sans-serif;-webkit-font-smoothing:antialiased}
.s{position:relative;width:${W}px;height:${H}px;overflow:hidden;text-align:center}
.dark{background-color:${C.black};color:${C.cream}}
.cream{background-color:${C.cream};color:${C.black}}
.orange{background-color:${C.orange};color:${C.black}}
.grid{background-image:linear-gradient(rgba(201,179,161,.07) 2px,transparent 2px),linear-gradient(90deg,rgba(201,179,161,.07) 2px,transparent 2px);background-size:90px 90px;background-position:-2px -2px}
.clear{background:transparent}
.d{font-family:Archivo,Arial,sans-serif;font-weight:800;letter-spacing:-.025em;line-height:1.02}
.acc{color:${C.orange}} .cream .acc{color:${C.oink}} .orange .acc{color:${C.cream}}
.logo{position:absolute;left:0;right:0;display:flex;justify-content:center;align-items:center;gap:14px;font-family:Archivo;font-weight:800;font-size:32px;letter-spacing:-.01em;z-index:5}
.logo.t{top:60px} .logo.b{bottom:60px}
.mark{height:50px;width:auto}
.eyebrow{font-size:23px;font-weight:700;letter-spacing:.2em;text-transform:uppercase}
.col{position:absolute;left:90px;right:90px;display:flex;flex-direction:column;align-items:center}
.mid{top:0;bottom:0;justify-content:center}
.body{font-size:36px;line-height:1.38;max-width:840px}
.bg{position:absolute;left:0;right:0;top:0;bottom:0;background-size:cover;background-position:center}
.rule{width:80px;height:7px;background:${C.orange}}
.orange .rule{background:${C.black}}
.cta{display:inline-flex;align-items:center;gap:18px;background:${C.orange};color:${C.black};font-family:Archivo;font-weight:800;font-size:42px;padding:28px 48px;border-radius:6px}
.orange .cta{background:${C.black};color:${C.cream}}
.chip{display:inline-block;padding:14px 24px;border-radius:999px;font-size:25px;font-weight:600}
.tag{display:inline-block;font-family:Archivo;font-weight:800;font-size:28px;letter-spacing:.14em;padding:14px 24px}
.swipe{position:absolute;left:0;right:0;bottom:56px;display:flex;justify-content:center;align-items:center;gap:12px;font-size:23px;font-weight:700;letter-spacing:.08em;z-index:5;text-shadow:0 1px 8px rgba(0,0,0,.5)}
.grain{position:absolute;inset:0;z-index:6;pointer-events:none;opacity:.09;mix-blend-mode:overlay}
.fade-b{position:absolute;left:0;right:0;bottom:0;background:linear-gradient(transparent,${C.black} 72%)}
.fade-t{position:absolute;left:0;right:0;top:0;height:300px;background:linear-gradient(rgba(18,16,16,.75),transparent)}
`;

const GRAIN = `<svg class="grain" width="${W}" height="${H}"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>`;
const page = (body, grain) => `<!doctype html><html lang="es"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@700;800&family=Inter:wght@400;500;600;700&display=block" rel="stylesheet">
<style>${CSS}</style></head><body>${grain ? body.replace(/<\/div>\s*$/, GRAIN + "</div>") : body}</body></html>`;

const arrow = (col) => `<svg width="34" height="22" viewBox="0 0 34 22"><path d="M0 11h30M21 2l9 9-9 9" fill="none" stroke="${col}" stroke-width="3.5"/></svg>`;
const logo = (pos = "t", col = "") => `<div class="logo ${pos}" style="${col ? "color:" + col : ""}">${LOGO}ConstruSur</div>`;
const swipe = (col = C.orange) => `<div class="swipe" style="color:${col}">Deslice ${arrow(col)}</div>`;

// Cierre: titular arriba, botón exactamente al centro del arte, logo centrado abajo.
const cierre = (tono, frase, accion = "Conversemos hoy") => {
  const btnCol = tono === "orange" ? C.cream : C.black;
  return `<div class="s ${tono} ${tono === "dark" ? "grid" : ""}">
  <div class="col" style="bottom:${H / 2 + 90}px"><div class="rule" style="margin-bottom:44px"></div><div class="d" style="font-size:88px">${frase}</div></div>
  <div style="position:absolute;left:0;right:0;top:${H / 2}px;transform:translateY(-50%);display:flex;justify-content:center"><div class="cta">${accion} ${arrow(btnCol)}</div></div>
  <div class="col" style="top:${H / 2 + 90}px"><div style="font-size:28px;font-weight:600;opacity:.8">Escríbanos por WhatsApp</div></div>
  ${logo("b")}</div>`;
};

// Ilustraciones
const hoja = (w) => `<svg width="${w}" viewBox="0 0 520 660"><rect x="10" y="10" width="500" height="640" rx="10" fill="${C.white}" stroke="${C.black}" stroke-width="4"/>
<rect x="50" y="56" width="230" height="22" fill="${C.black}"/><rect x="50" y="94" width="150" height="12" fill="${C.soft}"/>
${["Estructura", "Paredes", "Pisos", "Baños", "Cocina", "Electricidad", "Acabados"].map((p, i) => `<text x="50" y="${180 + i * 64}" font-family="Inter" font-size="28" font-weight="600" fill="${C.black}">${p}</text><rect x="330" y="${160 + i * 64}" width="${[140, 110, 90, 120, 100, 80, 130][i]}" height="16" rx="8" fill="${C.orange}"/><line x1="50" y1="${200 + i * 64}" x2="470" y2="${200 + i * 64}" stroke="#e6ddd2" stroke-width="2"/>`).join("")}
<rect x="50" y="602" width="420" height="4" fill="${C.black}"/></svg>`;
const plano = `<svg width="760" viewBox="0 0 760 560"><rect x="20" y="20" width="720" height="520" fill="none" stroke="${C.cream}" stroke-width="10"/>
<line x1="380" y1="20" x2="380" y2="300" stroke="${C.cream}" stroke-width="8"/><line x1="20" y1="300" x2="300" y2="300" stroke="${C.cream}" stroke-width="8"/><line x1="460" y1="300" x2="740" y2="300" stroke="${C.cream}" stroke-width="8"/>
<line x1="560" y1="300" x2="560" y2="540" stroke="${C.cream}" stroke-width="8" stroke-dasharray="4 18" opacity=".35"/><line x1="640" y1="300" x2="640" y2="540" stroke="${C.orange}" stroke-width="10"/><path d="M578 420h44M606 404l16 16-16 16" fill="none" stroke="${C.orange}" stroke-width="6"/>
<path d="M20 160 a90 90 0 0 1 90 -90" fill="none" stroke="${C.soft}" stroke-width="4"/>
<text x="200" y="170" font-family="Inter" font-size="26" fill="${C.soft}" text-anchor="middle">Sala</text><text x="560" y="170" font-family="Inter" font-size="26" fill="${C.soft}" text-anchor="middle">Cocina</text><text x="160" y="430" font-family="Inter" font-size="26" fill="${C.soft}" text-anchor="middle">Cuarto</text><text x="430" y="430" font-family="Inter" font-size="26" fill="${C.soft}" text-anchor="middle">Baño</text></svg>`;
const icon = {
  contrato: `<svg width="104" height="104" viewBox="0 0 150 150" fill="none" stroke="${C.orange}" stroke-width="7"><rect x="28" y="14" width="94" height="122" rx="6"/><path d="M48 46h54M48 68h54M48 90h30"/><path d="M50 116c10-12 18 6 28-6s14 4 22-2"/></svg>`,
  crono: `<svg width="104" height="104" viewBox="0 0 150 150" fill="none" stroke="${C.orange}" stroke-width="7"><rect x="14" y="26" width="122" height="108" rx="6"/><path d="M14 56h122M46 12v28M104 12v28"/><circle cx="48" cy="86" r="7" fill="${C.orange}"/><circle cx="75" cy="86" r="7" fill="${C.orange}"/><circle cx="102" cy="86" r="7"/><circle cx="48" cy="112" r="7"/></svg>`,
  pagos: `<svg width="104" height="104" viewBox="0 0 150 150" fill="none" stroke="${C.orange}" stroke-width="7"><path d="M16 120h118"/><rect x="24" y="84" width="22" height="36" fill="${C.orange}"/><rect x="64" y="60" width="22" height="60" fill="${C.orange}"/><rect x="104" y="30" width="22" height="90"/></svg>`,
};

// Foto completa: logo centrado arriba, titular centrado abajo
const fotoCompleta = (img, pos, eyebrow, titular, sub = "", extra = "", conSwipe = false) => `<div class="s dark"><div class="bg" style="background-image:url(${IMG}${img});background-position:${pos}"></div>
  <div class="fade-t"></div><div class="fade-b" style="height:880px;background:linear-gradient(transparent,rgba(18,16,16,.9) 45%,${C.black} 70%)"></div>${logo("t")}
  <div class="col" style="bottom:${conSwipe ? 140 : 120}px">${eyebrow ? `<div class="eyebrow acc" style="margin-bottom:22px">${eyebrow}</div>` : ""}<div class="d" style="font-size:96px">${titular}</div>${sub ? `<div class="body" style="margin-top:24px;color:${C.soft}">${sub}</div>` : ""}${extra}</div>${conSwipe ? swipe() : ""}</div>`;

// Máscara que deja transparente la banda del video (1080×608, centrada en el arte)
const BANDA_Y = Math.round((H - 608) / 2);
const mascara = `-webkit-mask:linear-gradient(#000 0 ${BANDA_Y}px,transparent ${BANDA_Y}px ${BANDA_Y + 608}px,#000 ${BANDA_Y + 608}px)`;

// ---------- PIEZAS ----------
// Lámina = texto HTML (PNG) u objeto { html, video } (MP4: el html es la capa de encima).
const P = [];
const add = (carpeta, slides) => P.push({ carpeta, slides: slides.map((x) => (typeof x === "string" ? { html: x } : x)) });

// 06 · Publicación única (foto)
add("06-ya-no-es-solo-un-plano", [
  fotoCompleta("dron-2.jpg", "50% 50%", "San Ramón, Alajuela · Obra en curso", `Ya no es solo<br>un <span class="acc">plano.</span>`, "La placa flotante de fundación ya está armada.",
    `<div style="display:flex;gap:12px;justify-content:center;margin-top:34px">${["73 m²", "Block clase A", "Placa flotante"].map((c) => `<span class="chip" style="background:${C.card};color:${C.cream}">${c}</span>`).join("")}</div>`),
]);

// 05 · ¿Render o foto real?  (carrusel con video)
add("05-render-o-foto-real", [
  { video: { tipo: "kenburns", img: "render-fachada.jpg", x: 0.42 }, html: `<div class="s clear"><div class="fade-t" style="height:640px;background:linear-gradient(rgba(18,16,16,.92),rgba(18,16,16,.6) 55%,transparent)"></div><div class="fade-b" style="height:360px;background:linear-gradient(transparent,rgba(18,16,16,.8))"></div>
    ${logo("t", C.cream)}<div class="col" style="top:190px;color:${C.cream}"><div class="d" style="font-size:124px">¿Render o<br><span class="acc">foto real?</span></div></div>
    <div class="col" style="bottom:130px;color:${C.cream}"><div class="body">Adivine antes de deslizar.</div></div>${swipe()}</div>` },
  `<div class="s dark"><div class="bg" style="background-image:url(${IMG}render-fachada.jpg);bottom:auto;height:820px;background-position:42% 50%"></div>
   <div class="fade-t"></div>${logo("t")}<div style="position:absolute;left:0;right:0;top:790px;display:flex;justify-content:center"><span class="tag" style="background:${C.orange};color:${C.black}">RENDER</span></div>
   <div class="col" style="top:900px"><div class="d" style="font-size:82px">Así se aprobó <span class="acc">en 3D.</span></div><div class="body" style="margin-top:22px;color:${C.soft}">Cada espacio se revisó antes de mover tierra.</div></div></div>`,
  { video: { tipo: "banda", ss: 4 }, html: `<div class="s dark grid" style="${mascara}">
    ${logo("t")}<div class="col" style="top:200px"><span class="tag" style="background:${C.cream};color:${C.black}">FOTO REAL · HOY</span></div>
    <div class="col" style="top:${BANDA_Y + 608 + 50}px"><div class="d" style="font-size:76px">Así va <span class="acc">la obra.</span></div><div class="body" style="margin-top:16px;color:${C.soft};font-size:32px">Block clase A, columnas de concreto y placa flotante.</div></div></div>` },
  cierre("orange", "Lo que diseñamos con usted es lo que construimos.", "Cotice hoy"),
]);

// 01 · Quién responde por su casa  (solo fotos)
add("01-quien-responde-por-su-casa", [
  `<div class="s dark"><div class="bg" style="background-image:url(${IMG}josue.jpg);right:540px;background-position:50% 25%"></div><div class="bg" style="background-image:url(${IMG}kenneth.jpg);left:540px;background-position:40% 25%"></div>
   <div class="fade-t"></div><div class="fade-b" style="height:640px"></div>${logo("t")}
   <div class="col" style="bottom:140px"><div class="d" style="font-size:92px">Conozca a quien va a responder <span class="acc">por su casa.</span></div></div>${swipe()}</div>`,
  fotoCompleta("josue.jpg", "50% 22%", "Socio fundador", "Josué", "Con nombre, con cara y en la obra. Usted siempre sabe a quién llamar."),
  fotoCompleta("kenneth.jpg", "40% 22%", "Socio fundador", "Kenneth", "Un mismo equipo le acompaña de principio a fin."),
  cierre("dark", `Aquí la <span class="acc">palabra vale.</span>`),
]);

// 02 · La hoja que le da el control  (solo fotos)
add("02-la-hoja-del-control", [
  `<div class="s orange">${logo("t")}<div class="col" style="top:170px"><div class="d" style="font-size:96px">Con esta hoja usted <span class="acc">controla su construcción.</span></div></div>
   <div style="position:absolute;left:0;right:0;top:660px;display:flex;justify-content:center"><div style="transform:rotate(-3deg)">${hoja(480)}</div></div></div>`,
  `<div class="s cream">${logo("t")}<div class="col" style="top:180px"><div class="eyebrow acc">Presupuesto por partida</div><div class="d" style="font-size:84px;margin-top:16px">Cada cosa con <span class="acc">su costo.</span></div>
   <div style="width:760px;margin-top:56px">${["Estructura", "Paredes", "Pisos", "Baños", "Cocina", "Electricidad", "Acabados"].map((p, i) => `<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #ddd2c4;padding:22px 0"><span style="font-size:34px;font-weight:600">${p}</span><span style="display:block;height:18px;border-radius:9px;background:${C.orange};width:${[300, 230, 190, 250, 210, 160, 270][i]}px"></span></div>`).join("")}</div>
   <div style="font-size:22px;margin-top:30px;color:${C.oink}">Ilustrativo. Su presupuesto se arma en el anteproyecto.</div></div></div>`,
  fotoCompleta("render-sala.jpg", "50% 50%", "", `Usted ve en qué se va <span class="acc">cada colón.</span>`, "Y decide dónde invertir más: ¿mejor cocina, más acabados o un cuarto extra?"),
  cierre("orange", "Así firma con todo claro.", "Cotice hoy"),
]);

// 03 · Construir y dormir en paz  (carrusel con video)
add("03-construir-y-dormir-en-paz", [
  { video: { tipo: "kenburns", img: "render-sala.jpg", x: 0.5 }, html: `<div class="s clear"><div class="fade-t"></div><div class="fade-b" style="height:820px;background:linear-gradient(transparent,rgba(18,16,16,.92) 70%)"></div>
    ${logo("t", C.cream)}<div class="col" style="bottom:150px;color:${C.cream}"><div class="d" style="font-size:108px">Construir y <span class="acc">dormir en paz:</span> sí se puede.</div></div>${swipe()}</div>` },
  `<div class="s dark grid">${logo("t")}<div class="col mid" style="padding-top:40px"><div class="eyebrow acc">Antes de empezar</div><div class="d" style="font-size:80px;margin-top:16px;margin-bottom:44px">Tres cosas claras, <span class="acc">firmadas.</span></div>
   ${[["contrato", "Contrato", "Alcance, materiales y responsables, por escrito."], ["crono", "Cronograma por hitos", "Cada etapa con su fecha."], ["pagos", "Pagos por hitos", "Usted paga conforme la obra avanza."]].map(([ic, t, d]) => `<div style="display:flex;flex-direction:column;align-items:center;padding:22px 0">${icon[ic]}<div class="d" style="font-size:50px;margin-top:12px">${t}</div><div style="font-size:30px;margin-top:8px;color:${C.soft}">${d}</div></div>`).join("")}</div></div>`,
  { video: { tipo: "banda", ss: 0 }, html: `<div class="s cream" style="${mascara}">
    ${logo("t")}<div class="col" style="top:210px"><div class="eyebrow acc">Y cada semana</div></div>
    <div class="col" style="top:${BANDA_Y + 608 + 50}px"><div class="d" style="font-size:76px">Véalo con <span class="acc">sus propios ojos.</span></div><div class="body" style="margin-top:16px;font-size:32px">Fotos, avance y gasto en su reporte.</div></div></div>` },
  cierre("dark", `Usted disfruta el proceso. <span class="acc">Nosotros le informamos.</span>`),
]);

// 07 · Tres cosas que reviso siempre en una obra  (carrusel con video)
add("07-tres-cosas-que-reviso", [
  fotoCompleta("josue.jpg", "50% 20%", "Josué · Socio fundador", `Tres cosas que reviso <span class="acc">siempre en una obra.</span>`, "", "", true),
  { video: { tipo: "fondo", ss: 2 }, html: `<div class="s" style="background:rgba(18,16,16,.8);color:${C.cream}">${logo("t", C.cream)}<div class="col mid" style="padding-top:40px">
    ${[["El plano", "Lo construido coincide con lo dibujado."], ["El trabajo de la semana", "Cada detalle queda bien antes de seguir."], ["Lo que sigue", "Tareas claras y el material a mano."]].map(([t, d], i) => `<div style="padding:34px 0;${i ? "border-top:2px solid rgba(224,146,95,.45);" : ""}width:820px"><div class="d acc" style="font-size:64px">${i + 1}</div><div class="d" style="font-size:60px;margin-top:8px">${t}</div><div style="font-size:31px;margin-top:10px;color:${C.soft}">${d}</div></div>`).join("")}</div></div>` },
  cierre("orange", "Eso mismo lo ve usted en su reporte semanal."),
]);

// 08 · Esta pared se mueve con un lápiz  (solo fotos)
add("08-se-mueve-con-un-lapiz", [
  `<div class="s dark grid">${logo("t")}<div class="col" style="top:180px"><div class="d" style="font-size:100px">Esta pared se mueve <span class="acc">con un lápiz.</span></div></div>
   <div style="position:absolute;left:0;right:0;top:660px;display:flex;justify-content:center">${plano}</div></div>`,
  `<div class="s cream"><div class="bg" style="background-image:url(${IMG}render-comedor.jpg);top:auto;height:560px"></div>${logo("t")}
   <div class="col" style="top:180px"><div class="eyebrow acc">En el plano</div><div class="d" style="font-size:90px;margin-top:16px">Se prueban <span class="acc">las ideas.</span></div><div class="body" style="margin-top:26px">Más luz, más espacio, otro cuarto: en el plano, cambiar es fácil.</div></div></div>`,
  `<div class="s dark"><div class="bg" style="background-image:url(${IMG}dron-14.jpg);top:auto;height:560px"></div><div style="position:absolute;left:0;right:0;bottom:400px;height:160px;background:linear-gradient(${C.black},transparent)"></div>${logo("t")}
   <div class="col" style="top:180px"><div class="eyebrow acc">Con la obra en marcha</div><div class="d" style="font-size:90px;margin-top:16px">Se conversa <span class="acc">según la etapa.</span></div><div class="body" style="margin-top:26px;color:${C.soft}">Usted ve por escrito el costo y el plazo del cambio antes de decidir.</div></div></div>`,
  cierre("orange", "Traiga sus ideas desde el inicio."),
]);

// 09 · Tres respuestas para empezar su casa  (solo fotos)
add("09-tres-respuestas-para-empezar", [
  fotoCompleta("kenneth.jpg", "40% 20%", "Kenneth · Socio fundador", `Con tres respuestas <span class="acc">empezamos su casa.</span>`, "", "", true),
  `<div class="s cream">${logo("t")}<div class="col mid" style="padding-top:60px">${[["Dónde", "Un lote con agua y uso de suelo revisados."], ["Qué", "Cuántos cuartos, cuántas plantas y para quién."], ["Cuánto", "Un número aproximado. Con eso ya trabajamos."]].map(([t, d], i) => `<div style="padding:34px 0;width:840px;${i ? `border-top:3px solid ${C.black};` : ""}"><div class="d" style="font-size:120px;color:${C.oink}">${t}</div><div class="body" style="margin:10px auto 0;font-size:34px">${d}</div></div>`).join("")}</div></div>`,
  `<div class="s cream">${logo("t")}<div class="col mid" style="padding-top:40px"><div class="eyebrow acc">Después, los trámites</div><div class="d" style="font-size:78px;margin-top:16px;margin-bottom:40px">Le acompañamos <span class="acc">en cada paso.</span></div>
   ${["Certificado de uso de suelo", "Disponibilidad de agua", "Planos visados por el CFIA", "Póliza de riesgos del INS", "Permiso de construcción municipal"].map((t, i) => `<div style="width:760px;border-top:2px solid #ddd2c4;padding:22px 0;font-size:34px;font-weight:600"><span class="d" style="color:${C.oink};margin-right:16px">${i + 1}</span>${t}</div>`).join("")}
   <div style="font-size:22px;margin-top:30px;color:${C.oink}">Los requisitos exactos varían según el cantón.</div></div></div>`,
  cierre("orange", "Con eso arrancamos su anteproyecto.", "Cotice hoy"),
]);

// 10 · La casa ideal  (publicación única)
add("10-la-casa-ideal", [
  `<div class="s dark grid">${logo("t")}<div class="col mid" style="padding-top:40px"><div class="eyebrow acc">Esto o aquello</div><div class="d" style="font-size:92px;margin-top:16px;margin-bottom:56px">Arme su casa ideal <span class="acc">en 20 segundos.</span></div>
   ${[["Una planta", "Dos plantas"], ["Cocina abierta", "Cocina cerrada"], ["Más cuartos", "Más patio"], ["Piscina", "Terraza techada"]].map(([a, b]) => `<div style="display:grid;grid-template-columns:380px 80px 380px;align-items:center;margin-bottom:22px"><div style="background:${C.card};padding:30px 20px;border-radius:6px;font-family:Archivo;font-weight:700;font-size:38px">${a}</div><div class="d acc" style="font-size:34px">o</div><div style="background:${C.card};padding:30px 20px;border-radius:6px;font-family:Archivo;font-weight:700;font-size:38px">${b}</div></div>`).join("")}
   <div class="body" style="margin-top:40px">¿Usted con cuál va? <b class="acc">Cuéntenos en los comentarios.</b></div></div></div>`,
]);

// ---------- RENDER ----------
const ff = (args) => execFileSync("ffmpeg", ["-v", "error", "-y", ...args], { stdio: "inherit" });
const DUR = 8;

function video(spec, overlay, out) {
  // El dron se grabó a 24 cps: se exporta igual para no duplicar cuadros. Los renders, a 30 cps.
  const fps = spec.tipo === "kenburns" ? 30 : 24;
  const enc = ["-r", String(fps), "-t", String(DUR), "-c:v", "libx264", "-preset", "slow", "-crf", "18", "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-an", out];
  if (spec.tipo === "banda") {
    // Video completo de 1080×608 (sin recortar) en una banda al centro del arte
    ff(["-f", "lavfi", "-i", `color=c=0x121010:s=${W}x${H}:r=24:d=${DUR}`, "-ss", String(spec.ss), "-i", VIDEO, "-i", overlay,
      "-filter_complex", `[1:v]scale=1080:608:flags=lanczos,setsar=1[v];[0:v][v]overlay=0:${BANDA_Y}:shortest=1[b];[b][2:v]overlay=0:0,format=yuv420p`, ...enc]);
  } else if (spec.tipo === "fondo") {
    ff(["-ss", String(spec.ss), "-i", VIDEO, "-i", overlay,
      "-filter_complex", `[0:v]crop=576:720:352:0,scale=${W}:${H}:flags=lanczos,setsar=1[v];[v][1:v]overlay=0:0,format=yuv420p`, ...enc]);
  } else if (spec.tipo === "kenburns") {
    // Acercamiento lento sobre el render, calculado a 4× la resolución final y reducido
    // al final, para que el movimiento sea continuo (sin saltos de un píxel). Con aceleración suave.
    const frames = DUR * 30;
    const cx = Math.max(0, Math.min(640, Math.round(1600 * spec.x - 480)));
    const z = `1+0.08*(1-cos(PI*on/${frames}))/2`;
    ff(["-loop", "1", "-i", path.join(SRC, spec.img), "-i", overlay,
      "-filter_complex", `[0:v]crop=960:1200:${cx}:0,scale=4320:5400:flags=lanczos,zoompan=z='${z}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=${frames}:s=4320x5400:fps=30,scale=${W}:${H}:flags=lanczos,setsar=1[v];[v][1:v]overlay=0:0,format=yuv420p`, ...enc]);
  }
}

(async () => {
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1 })).newPage();
  const tmp = path.join(__dirname, "_tmp.html");
  let n = 0, v = 0;
  for (const { carpeta, slides } of P) {
    const dir = path.join(ROOT, carpeta);
    fs.rmSync(dir, { recursive: true, force: true });
    fs.mkdirSync(dir, { recursive: true });
    for (let i = 0; i < slides.length; i++) {
      const s = slides[i];
      const base = path.join(dir, slides.length > 1 ? `${carpeta.slice(0, 2)}-${i + 1}` : carpeta.slice(0, 2));
      fs.writeFileSync(tmp, page(s.html, !s.video));
      await p.goto("file://" + tmp, { waitUntil: "networkidle" });
      await p.evaluate(() => document.fonts.ready);
      if (s.video) {
        const ov = base + "-capa.png";
        await p.screenshot({ path: ov, clip: { x: 0, y: 0, width: W, height: H }, omitBackground: true });
        video(s.video, ov, base + ".mp4");
        fs.rmSync(ov);
        v++;
      } else {
        await p.screenshot({ path: base + ".png", clip: { x: 0, y: 0, width: W, height: H } });
        n++;
      }
    }
  }
  await b.close();
  fs.rmSync(tmp, { force: true });
  console.log(`publicaciones: ${P.length} · imágenes: ${n} · videos: ${v}`);
})();
