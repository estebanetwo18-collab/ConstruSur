// Genera las piezas estáticas de Diciembre–Enero (1080×1350, 4:5) a PNG.
// Uso: node contenido/dic-ene/_fuente/generar.js   (desde la raíz del repo)
// Requiere playwright (preinstalado) y las imágenes de _fuente/img.
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const IMG = "file://" + path.join(__dirname, "img") + "/";
const LOGO = fs
  .readFileSync(path.join(__dirname, "..", "..", "..", "public", "brand", "construsur-logo.svg"), "utf8")
  .replace(/fill="#ffffff"/, 'fill="currentColor"')
  .replace("<svg ", '<svg class="mark" ');

const C = { black: "#121010", ink: "#1c1714", brown: "#4a3426", card: "#2a1f18", line: "#6b4a32", soft: "#c9b3a1", orange: "#e0925f", oink: "#9a4e2e", cream: "#f4f0e8", white: "#ffffff" };

const CSS = `
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;height:1350px;overflow:hidden}
body{font-family:Inter,Arial,sans-serif;-webkit-font-smoothing:antialiased}
.s{position:relative;width:1080px;height:1350px;overflow:hidden}
.dark{background:${C.black};color:${C.cream}}
.dark,.brown{background-image:linear-gradient(rgba(201,179,161,.07) 2px,transparent 2px),linear-gradient(90deg,rgba(201,179,161,.07) 2px,transparent 2px);background-size:90px 90px;background-position:-2px -2px}
.grain{position:absolute;inset:0;z-index:6;pointer-events:none;opacity:.10;mix-blend-mode:overlay}
.cream{background:${C.cream};color:${C.black}}
.orange{background:${C.orange};color:${C.black}}
.brown{background:${C.card};color:${C.cream}}
.d{font-family:Archivo,Arial,sans-serif;font-weight:800;letter-spacing:-.02em;line-height:1.02}
.acc{color:${C.orange}}
.cream .acc{color:${C.oink}}
.orange .acc{color:${C.cream}}
.orange .cta{background:${C.black};color:${C.cream}}
.orange .cta path{stroke:${C.cream}}
.top{position:absolute;left:72px;right:72px;top:64px;display:flex;align-items:center;justify-content:space-between;z-index:5}
.brand{display:flex;align-items:center;gap:14px;font-family:Archivo;font-weight:800;font-size:30px;letter-spacing:-.01em}
.mark{height:46px;width:auto}
.count{font-size:22px;font-weight:600;letter-spacing:.12em;opacity:.75}
.eyebrow{font-size:24px;font-weight:700;letter-spacing:.16em;text-transform:uppercase}
.pad{position:absolute;left:72px;right:72px}
.chip{display:inline-block;padding:14px 22px;border-radius:999px;font-size:24px;font-weight:600}
.swipe{text-shadow:0 1px 8px rgba(0,0,0,.6);z-index:5;position:absolute;right:72px;bottom:64px;font-size:24px;font-weight:700;letter-spacing:.06em;display:flex;align-items:center;gap:12px}
.foot{position:absolute;left:72px;right:72px;bottom:64px;display:flex;justify-content:space-between;align-items:flex-end;font-size:24px}
.bg{position:absolute;inset:0;background-size:cover;background-position:center}
.num{font-family:Archivo;font-weight:800;font-size:150px;line-height:.8;color:${C.orange}}
.body{font-size:38px;line-height:1.35}
.small{font-size:26px;line-height:1.4}
.rule{width:96px;height:8px;background:${C.orange}}
.cta{display:inline-flex;align-items:center;gap:16px;background:${C.orange};color:${C.black};font-weight:800;font-family:Archivo;font-size:40px;padding:26px 40px;border-radius:6px}
.scrim{position:absolute;left:0;right:0;top:0;height:260px;background:linear-gradient(rgba(18,16,16,.72),rgba(18,16,16,0));z-index:4}
.ph .top{color:${C.cream}!important}
.tag{position:absolute;z-index:4;font-family:Archivo;font-weight:800;font-size:30px;letter-spacing:.12em;padding:14px 22px;background:${C.black};color:${C.cream}}
`;

const GRAIN = `<svg class="grain" width="1080" height="1350"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>`;
const page = (body) => `<!doctype html><html lang="es"><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800&family=Inter:wght@400;500;600;700&display=block" rel="stylesheet">
<style>${CSS}</style></head><body>${body.replace(/<\/div>\s*$/, GRAIN + "</div>")}</body></html>`;

const top = (n, t, tone = "") => `<div class="top" style="${tone}"><div class="brand">${LOGO}ConstruSur</div>${t > 1 ? `<div class="count">${String(n).padStart(2, "0")} / ${String(t).padStart(2, "0")}</div>` : ""}</div>`;
const swipe = (col = C.orange) => `<div class="swipe" style="color:${col}">Deslice <svg width="44" height="24" viewBox="0 0 44 24"><path d="M0 12h40M30 2l10 10-10 10" fill="none" stroke="${col}" stroke-width="3.5"/></svg></div>`;
const cierre = (frase, accion = "Conversemos hoy") => `
  <div class="pad" style="top:300px"><div class="rule" style="margin-bottom:48px"></div>
  <div class="d" style="font-size:96px">${frase}</div></div>
  <div class="pad" style="top:820px"><div class="cta">${accion} <svg width="34" height="22" viewBox="0 0 34 22"><path d="M0 11h30M21 2l9 9-9 9" fill="none" stroke="${C.black}" stroke-width="3.5"/></svg></div>
  <div class="small" style="margin-top:36px;opacity:.85">WhatsApp 7222-9812 · Enlace en la biografía</div></div>
  <div class="foot" style="opacity:.6"><span>constru-sur.vercel.app</span><span>@construsur_s.a</span></div>`;

// Ilustraciones simples (SVG)
const hoja = (w = 520) => `<svg width="${w}" viewBox="0 0 520 660"><rect x="10" y="10" width="500" height="640" rx="10" fill="${C.white}" stroke="${C.black}" stroke-width="4"/>
<rect x="50" y="56" width="230" height="22" fill="${C.black}"/><rect x="50" y="94" width="150" height="12" fill="${C.soft}"/>
${["Estructura", "Paredes", "Pisos", "Baños", "Cocina", "Electricidad", "Acabados"].map((p, i) => `<text x="50" y="${180 + i * 64}" font-family="Inter" font-size="28" font-weight="600" fill="${C.black}">${p}</text><rect x="330" y="${160 + i * 64}" width="${[140, 110, 90, 120, 100, 80, 130][i]}" height="16" rx="8" fill="${C.orange}"/><line x1="50" y1="${200 + i * 64}" x2="470" y2="${200 + i * 64}" stroke="#e6ddd2" stroke-width="2"/>`).join("")}
<rect x="50" y="602" width="420" height="4" fill="${C.black}"/></svg>`;

const plano = (mover = true) => `<svg width="760" viewBox="0 0 760 560"><rect x="20" y="20" width="720" height="520" fill="none" stroke="${C.cream}" stroke-width="10"/>
<line x1="380" y1="20" x2="380" y2="300" stroke="${C.cream}" stroke-width="8"/><line x1="20" y1="300" x2="300" y2="300" stroke="${C.cream}" stroke-width="8"/><line x1="460" y1="300" x2="740" y2="300" stroke="${C.cream}" stroke-width="8"/>
${mover ? `<line x1="560" y1="300" x2="560" y2="540" stroke="${C.cream}" stroke-width="8" stroke-dasharray="4 18" opacity=".35"/><line x1="640" y1="300" x2="640" y2="540" stroke="${C.orange}" stroke-width="10"/><path d="M578 420h44M606 404l16 16-16 16" fill="none" stroke="${C.orange}" stroke-width="6"/>` : `<line x1="560" y1="300" x2="560" y2="540" stroke="${C.cream}" stroke-width="8"/>`}
<path d="M20 160 a90 90 0 0 1 90 -90" fill="none" stroke="${C.soft}" stroke-width="4"/>
<text x="120" y="190" font-family="Inter" font-size="26" fill="${C.soft}">Sala</text><text x="460" y="190" font-family="Inter" font-size="26" fill="${C.soft}">Cocina</text><text x="120" y="440" font-family="Inter" font-size="26" fill="${C.soft}">Cuarto</text><text x="400" y="440" font-family="Inter" font-size="26" fill="${C.soft}">Baño</text>
</svg>`;

const icon = {
  contrato: `<svg width="150" height="150" viewBox="0 0 150 150" fill="none" stroke="${C.orange}" stroke-width="7"><rect x="28" y="14" width="94" height="122" rx="6"/><path d="M48 46h54M48 68h54M48 90h30"/><path d="M50 116c10-12 18 6 28-6s14 4 22-2"/></svg>`,
  crono: `<svg width="150" height="150" viewBox="0 0 150 150" fill="none" stroke="${C.orange}" stroke-width="7"><rect x="14" y="26" width="122" height="108" rx="6"/><path d="M14 56h122M46 12v28M104 12v28"/><circle cx="48" cy="86" r="7" fill="${C.orange}"/><circle cx="75" cy="86" r="7" fill="${C.orange}"/><circle cx="102" cy="86" r="7"/><circle cx="48" cy="112" r="7"/></svg>`,
  pagos: `<svg width="150" height="150" viewBox="0 0 150 150" fill="none" stroke="${C.orange}" stroke-width="7"><path d="M16 120h118"/><rect x="24" y="84" width="22" height="36" fill="${C.orange}"/><rect x="64" y="60" width="22" height="60" fill="${C.orange}"/><rect x="104" y="30" width="22" height="90"/></svg>`,
  reporte: `<svg width="150" height="150" viewBox="0 0 150 150" fill="none" stroke="${C.orange}" stroke-width="7"><rect x="38" y="8" width="74" height="134" rx="12"/><path d="M54 40h42M54 62h42" /><path d="M54 92h42M54 114h24" stroke="${C.cream}"/></svg>`,
};

// ---------- PIEZAS ----------
const P = [];
const add = (carpeta, slides) => P.push({ carpeta, slides });

// 06 · Post estático San Ramón (versión honesta: obra en curso)
add("06-ya-no-es-solo-un-plano", [
  `<div class="s dark"><div class="bg" style="background-image:url(${IMG}dron-2.jpg);height:820px;background-position:50% 55%"></div>
  <div style="position:absolute;left:0;right:0;top:560px;height:260px;background:linear-gradient(transparent,${C.black})"></div>
  ${top(1, 1)}
  <div class="pad" style="top:760px"><div class="eyebrow acc" style="margin-bottom:24px">San Ramón, Alajuela · Obra en curso</div>
  <div class="d" style="font-size:112px">Ya no es solo<br>un <span class="acc">plano.</span></div>
  <div class="body" style="margin-top:28px;color:${C.soft}">La placa flotante de fundación ya está armada.</div></div>
  <div class="foot"><div style="display:flex;gap:12px">${["73 m²", "Block clase A", "Placa flotante"].map((c) => `<span class="chip" style="background:${C.card};color:${C.cream}">${c}</span>`).join("")}</div></div></div>`,
]);

// 05 · ¿Render o foto real?
add("05-render-o-foto-real", [
  `<div class="s dark"><div class="bg" style="background-image:url(${IMG}render-fachada.jpg);background-position:42% 50%"></div>
  <div style="position:absolute;inset:0;background:linear-gradient(${C.black}cc,transparent 38%,transparent 62%,${C.black}ee)"></div>
  ${top(1, 4)}<div class="pad" style="top:190px"><div class="d" style="font-size:124px">¿Render<br>o <span class="acc">foto real?</span></div></div>
  <div class="pad small" style="bottom:150px;font-size:32px">Adivine antes de deslizar.</div>${swipe()}</div>`,
  `<div class="s dark"><div class="bg" style="background-image:url(${IMG}render-fachada.jpg);height:900px;background-position:42% 50%"></div>
  <div class="tag" style="left:72px;top:150px;background:${C.orange};color:${C.black}">RENDER</div>${top(2, 4)}
  <div class="pad" style="top:960px"><div class="d" style="font-size:78px">Así se aprobó <span class="acc">en 3D.</span></div>
  <div class="body" style="margin-top:20px;color:${C.soft}">Casa San Ramón: 73 m², una planta. Cada espacio se revisó antes de mover tierra.</div></div></div>`,
  `<div class="s dark"><div class="bg" style="background-image:url(${IMG}dron-14.jpg);height:900px;background-position:55% 50%"></div>
  <div class="tag" style="left:72px;top:150px">FOTO REAL · HOY</div>${top(3, 4)}
  <div class="pad" style="top:960px"><div class="d" style="font-size:78px">Así va <span class="acc">la obra.</span></div>
  <div class="body" style="margin-top:20px;color:${C.soft}">Block clase A, columnas de concreto y placa flotante de fundación, ya armada.</div></div></div>`,
  `<div class="s orange">${top(4, 4, `color:${C.black}`)}${cierre("Lo que diseñamos con usted es lo que construimos.", "Cotice hoy")}</div>`,
]);

// 01 · Quién responde por su casa
add("01-quien-responde-por-su-casa", [
  `<div class="s dark"><div class="bg" style="background-image:url(${IMG}josue.jpg);width:540px;height:1350px;background-position:50% 30%"></div>
  <div class="bg" style="background-image:url(${IMG}kenneth.jpg);left:540px;width:540px;height:1350px;background-position:40% 30%"></div>
  <div style="position:absolute;inset:0;background:linear-gradient(${C.black}dd,transparent 30%,transparent 50%,${C.black} 82%)"></div>
  ${top(1, 4)}<div class="pad" style="top:930px"><div class="d" style="font-size:104px">Conozca a quien va a responder <span class="acc">por su casa.</span></div></div>${swipe()}</div>`,
  ...[
    ["josue.jpg", "Josué", "Socio fundador", "Con nombre, con cara y en la obra. Si algo pasa, usted sabe a quién llamar.", "50% 25%"],
    ["kenneth.jpg", "Kenneth", "Socio fundador", "Un mismo equipo le acompaña de principio a fin. Nadie desaparece después de firmar.", "40% 25%"],
  ].map(([img, n, rol, txt, pos], i) => `<div class="s cream"><div class="bg" style="background-image:url(${IMG}${img});height:860px;background-position:${pos}"></div>${top(i + 2, 4)}
  <div class="pad" style="top:920px"><div class="eyebrow acc" style="margin-bottom:14px">${rol}</div><div class="d" style="font-size:110px">${n}</div>
  <div class="body" style="margin-top:22px;font-size:36px">${txt}</div></div></div>`),
  `<div class="s dark">${top(4, 4)}<div class="pad" style="top:240px">
  ${[["Un equipo", "de principio a fin."], ["Un reporte", "cada semana: qué se avanzó, qué se gastó y qué sigue."], ["Una palabra", "que se cumple."]].map(([a, b]) => `<div style="border-top:2px solid ${C.line};padding:34px 0"><span class="d acc" style="font-size:54px">${a}</span> <span class="body">${b}</span></div>`).join("")}
  </div><div class="pad" style="top:960px"><div class="d" style="font-size:72px;margin-bottom:40px">Aquí la palabra vale.</div><div class="cta">Conversemos hoy <svg width="34" height="22" viewBox="0 0 34 22"><path d="M0 11h30M21 2l9 9-9 9" fill="none" stroke="${C.black}" stroke-width="3.5"/></svg></div></div></div>`,
]);

// 02 · La hoja que le da el control
add("02-la-hoja-del-control", [
  `<div class="s orange">${top(1, 4, `color:${C.black}`)}<div class="pad" style="top:200px"><div class="d" style="font-size:108px">Con esta hoja usted <span style="color:${C.cream}">controla su construcción.</span></div></div>
  <div style="position:absolute;left:280px;top:720px;transform:rotate(-4deg)">${hoja(520)}</div>${swipe(C.black)}</div>`,
  `<div class="s cream">${top(2, 4)}<div class="pad" style="top:190px"><div class="eyebrow acc">Presupuesto por partida</div><div class="d" style="font-size:84px;margin-top:16px">Cada cosa con <span class="acc">su costo.</span></div></div>
  <div class="pad" style="top:470px">${["Estructura", "Paredes", "Pisos", "Baños", "Cocina", "Electricidad", "Acabados"].map((p, i) => `<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #ddd2c4;padding:22px 0"><span class="body" style="font-weight:600">${p}</span><span style="display:block;height:18px;border-radius:9px;background:${C.orange};width:${[300, 230, 190, 250, 210, 160, 270][i]}px"></span></div>`).join("")}</div>
  <div class="pad small" style="bottom:70px;color:${C.brown}">Ilustrativo. Su presupuesto se arma en el anteproyecto, con su diseño.</div></div>`,
  `<div class="s dark"><div class="bg" style="background-image:url(${IMG}render-sala.jpg);height:620px"></div><div style="position:absolute;left:0;right:0;top:460px;height:160px;background:linear-gradient(transparent,${C.black})"></div>${top(3, 4)}<div class="pad" style="top:640px"><div class="d" style="font-size:96px">Usted ve en qué se va <span class="acc">cada colón.</span></div>
  <div class="body" style="margin-top:30px;color:${C.soft}">Y decide dónde invertir más: ¿mejor cocina, más acabados o un cuarto extra?</div></div>${swipe()}</div>`,
  `<div class="s orange">${top(4, 4, `color:${C.black}`)}${cierre("Así firma con todo claro.", "Cotice hoy")}</div>`,
]);

// 03 · Construir y dormir en paz
const tres = [
  ["contrato", "Contrato", "Alcance, materiales y responsables, por escrito."],
  ["crono", "Cronograma por hitos", "Fundación, obra gris, acabados y entrega, cada una con su fecha."],
  ["pagos", "Pagos por hitos", "Usted paga conforme la obra avanza."],
];
add("03-construir-y-dormir-en-paz", [
  `<div class="s dark"><div class="bg" style="background-image:url(${IMG}render-sala.jpg)"></div><div style="position:absolute;inset:0;background:linear-gradient(${C.black}99,${C.black}55 40%,${C.black}f2 75%)"></div>${top(1, 3)}
  <div class="pad" style="top:780px"><div class="d" style="font-size:118px">Construir y <span class="acc">dormir en paz:</span> sí se puede.</div></div>${swipe()}</div>`,
  `<div class="s dark">${top(2, 3)}<div class="pad" style="top:190px"><div class="eyebrow acc">Antes de empezar</div><div class="d" style="font-size:76px;margin-top:14px">Tres cosas claras, <span class="acc">firmadas.</span></div></div>
  <div class="pad" style="top:500px">${tres.map(([ic, t, d]) => `<div style="display:flex;gap:40px;align-items:center;border-top:2px solid ${C.line};padding:40px 0"><div style="flex:none;transform:scale(.8);transform-origin:left center;width:120px">${icon[ic]}</div><div><div class="d" style="font-size:52px">${t}</div><div class="small" style="font-size:30px;margin-top:10px;color:${C.soft}">${d}</div></div></div>`).join("")}</div>${swipe()}</div>`,
  `<div class="s cream"><div class="bg" style="background-image:url(${IMG}dron-14.jpg);height:600px"></div><div class="tag" style="left:72px;top:150px">REPORTE DE LA SEMANA</div>${top(3, 3)}
  <div class="pad" style="top:670px"><div class="d" style="font-size:84px">Véalo con <span class="acc">sus propios ojos.</span></div>
  <div class="body" style="margin-top:22px;font-size:34px">Fotos, avance y gasto, cada semana. Usted disfruta el proceso; nosotros le informamos.</div>
  <div class="cta" style="margin-top:44px">Conversemos hoy <svg width="34" height="22" viewBox="0 0 34 22"><path d="M0 11h30M21 2l9 9-9 9" fill="none" stroke="${C.black}" stroke-width="3.5"/></svg></div></div></div>`,
]);

// 07 · Tres cosas que reviso siempre en una obra
const rev = [
  ["El plano", "Lo construido coincide con lo dibujado, medida por medida."],
  ["El trabajo de la semana", "Cada detalle queda bien antes de seguir."],
  ["Lo que sigue", "Tareas claras y el material a mano."],
];
add("07-tres-cosas-que-reviso", [
  `<div class="s dark"><div class="bg" style="background-image:url(${IMG}josue.jpg);background-position:50% 20%"></div><div style="position:absolute;inset:0;background:linear-gradient(transparent 40%,${C.black} 80%)"></div>
  ${top(1, 3)}<div class="pad" style="top:890px"><div class="eyebrow acc" style="margin-bottom:18px">Josué · Socio fundador</div><div class="d" style="font-size:96px">Tres cosas que reviso <span class="acc">siempre en una obra.</span></div></div>${swipe()}</div>`,
  `<div class="s dark"><div class="bg" style="background-image:url(${IMG}dron-6.jpg);height:560px"></div><div style="position:absolute;left:0;right:0;top:400px;height:160px;background:linear-gradient(transparent,${C.black})"></div>${top(2, 3)}
  <div class="pad" style="top:560px">${rev.map(([t, d], i) => `<div style="display:flex;gap:36px;align-items:baseline;border-top:2px solid ${C.line};padding:34px 0"><span class="d acc" style="font-size:72px;width:60px;flex:none">${i + 1}</span><div><div class="d" style="font-size:54px">${t}</div><div class="small" style="font-size:30px;margin-top:8px;color:${C.soft}">${d}</div></div></div>`).join("")}</div>${swipe()}</div>`,
  `<div class="s orange">${top(3, 3, `color:${C.black}`)}${cierre("Eso mismo lo ve usted en su reporte semanal.")}</div>`,
]);

// 08 · Esta pared se mueve con un lápiz
add("08-se-mueve-con-un-lapiz", [
  `<div class="s dark">${top(1, 4)}<div class="pad" style="top:190px"><div class="d" style="font-size:112px">Esta pared se mueve <span class="acc">con un lápiz.</span></div></div>
  <div style="position:absolute;left:160px;top:690px">${plano(true)}</div>${swipe()}</div>`,
  `<div class="s cream"><div class="bg" style="background-image:url(${IMG}render-comedor.jpg);top:auto;bottom:0;height:520px"></div>${top(2, 4)}<div class="pad" style="top:200px"><div class="eyebrow acc">En el plano</div><div class="d" style="font-size:96px;margin-top:16px">Se prueban <span class="acc">las ideas.</span></div>
  <div class="body" style="margin-top:36px">Más luz, más espacio, otro cuarto. Cambiar una línea en el plano es la forma más fácil de ajustar su casa.</div></div>
  <div class="pad" style="top:730px;display:flex;gap:14px;flex-wrap:wrap">${["Más luz", "Más espacio", "Otro cuarto"].map((c) => `<span class="chip" style="background:${C.black};color:${C.cream}">${c}</span>`).join("")}</div>${swipe(C.oink)}</div>`,
  `<div class="s dark"><div class="bg" style="background-image:url(${IMG}dron-14.jpg);top:auto;bottom:0;height:560px"></div><div style="position:absolute;left:0;right:0;bottom:400px;height:160px;background:linear-gradient(${C.black},transparent)"></div>${top(3, 4)}<div class="pad" style="top:200px"><div class="eyebrow acc">Con la obra en marcha</div><div class="d" style="font-size:96px;margin-top:16px">Se conversa <span class="acc">según la etapa.</span></div>
  <div class="body" style="margin-top:36px;color:${C.soft}">Antes de decidir, usted ve por escrito el costo y el plazo del cambio. Decide con todo claro.</div></div>${swipe()}</div>`,
  `<div class="s orange">${top(4, 4, `color:${C.black}`)}${cierre("Traiga sus ideas desde el inicio.")}</div>`,
]);

// 09 · Tres respuestas para empezar su casa
const resp = [
  ["Dónde", "Un lote con disponibilidad de agua y uso de suelo revisados."],
  ["Qué", "Cuántos cuartos, cuántas plantas y para quién es la casa."],
  ["Cuánto", "Un número aproximado. Con eso ya trabajamos."],
];
add("09-tres-respuestas-para-empezar", [
  `<div class="s dark"><div class="bg" style="background-image:url(${IMG}kenneth.jpg);background-position:40% 20%"></div><div style="position:absolute;inset:0;background:linear-gradient(transparent 40%,${C.black} 80%)"></div>
  ${top(1, 4)}<div class="pad" style="top:890px"><div class="eyebrow acc" style="margin-bottom:18px">Kenneth · Socio fundador</div><div class="d" style="font-size:100px">Con tres respuestas <span class="acc">empezamos su casa.</span></div></div>${swipe()}</div>`,
  `<div class="s cream">${top(2, 4)}<div class="pad" style="top:200px">${resp.map(([t, d]) => `<div style="border-top:3px solid ${C.black};padding:34px 0 46px"><div class="d" style="font-size:132px;color:${C.oink}">${t}</div><div class="body" style="font-size:36px;margin-top:12px">${d}</div></div>`).join("")}</div>${swipe(C.oink)}</div>`,
  `<div class="s cream">${top(3, 4)}<div class="pad" style="top:200px"><div class="eyebrow acc">Después, los trámites</div><div class="d" style="font-size:80px;margin-top:16px">Le acompañamos <span class="acc">en cada paso.</span></div></div>
  <div class="pad" style="top:520px">${["Certificado de uso de suelo · municipalidad", "Disponibilidad de agua · AyA, municipalidad o ASADA", "Planos constructivos visados · CFIA", "Póliza de riesgos del trabajo · INS", "Permiso de construcción · municipalidad"].map((t, i) => `<div style="display:flex;gap:24px;align-items:center;border-bottom:2px solid #ddd2c4;padding:24px 0"><span class="d" style="font-size:40px;color:${C.oink};width:50px">${i + 1}</span><span class="small" style="font-size:31px;font-weight:600">${t}</span></div>`).join("")}</div>
  <div class="pad small" style="bottom:70px;color:${C.brown};font-size:22px">Los requisitos exactos varían según el cantón.</div></div>`,
  `<div class="s orange">${top(4, 4, `color:${C.black}`)}${cierre("Con eso arrancamos su anteproyecto.", "Cotice hoy")}</div>`,
]);

// 10 · La casa ideal (esto o aquello)
const pares = [["Una planta", "Dos plantas"], ["Cocina abierta", "Cocina cerrada"], ["Más cuartos", "Más patio"], ["Piscina", "Terraza techada"]];
add("10-la-casa-ideal", [
  `<div class="s dark">${top(1, 1)}<div class="pad" style="top:180px"><div class="eyebrow acc">Esto o aquello</div><div class="d" style="font-size:96px;margin-top:14px">Arme su casa ideal <span class="acc">en 20 segundos.</span></div></div>
  <div class="pad" style="top:560px">${pares.map(([a, b], i) => `<div style="display:grid;grid-template-columns:1fr 90px 1fr;align-items:center;margin-bottom:22px"><div style="background:${C.card};padding:30px 26px;border-radius:6px;font-family:Archivo;font-weight:700;font-size:38px;text-align:center">${a}</div><div class="d acc" style="text-align:center;font-size:34px">o</div><div style="background:${C.card};padding:30px 26px;border-radius:6px;font-family:Archivo;font-weight:700;font-size:38px;text-align:center">${b}</div></div>`).join("")}</div>
  <div class="foot"><span class="body" style="font-size:34px">¿Usted con cuál va? <b class="acc">Cuéntenos en los comentarios.</b></span></div></div>`,
]);

// ---------- RENDER ----------
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  let total = 0;
  for (const { carpeta, slides } of P) {
    const dir = path.join(ROOT, carpeta);
    fs.mkdirSync(dir, { recursive: true });
    for (let i = 0; i < slides.length; i++) {
      const tmp = path.join(__dirname, "_tmp.html");
      let html = slides[i];
      if (/class="bg" style="(?![^"]*top:auto)/.test(html)) html = html.replace(/^(\s*)<div class="s ([^"]+)">/, '$1<div class="s ph $2"><div class="scrim"></div>');
      fs.writeFileSync(tmp, page(html));
      await p.goto("file://" + tmp, { waitUntil: "networkidle" });
      await p.evaluate(() => document.fonts.ready);
      const f = path.join(dir, slides.length > 1 ? `${carpeta.slice(0, 2)}-${i + 1}.png` : `${carpeta.slice(0, 2)}.png`);
      await p.screenshot({ path: f, clip: { x: 0, y: 0, width: 1080, height: 1350 } });
      total++;
    }
  }
  await b.close();
  fs.rmSync(path.join(__dirname, "_tmp.html"), { force: true });
  console.log("piezas:", P.length, "imágenes:", total);
})();
