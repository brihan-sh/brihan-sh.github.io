// Generates one static page per project in proyectos/<slug>.html.
//
//   node scripts/generar-proyectos.mjs              → pages ready to publish (placeholders hidden)
//   node scripts/generar-proyectos.mjs --borrador   → also shows the [placeholders] still to fill in
//
// Content lives in scripts/proyectos-datos.mjs; icons in scripts/iconos.mjs.
// Each page reuses its project's drawing from the card in index.html, so the
// home page stays the single source for those drawings. No dependencies.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PROYECTOS } from './proyectos-datos.mjs';
import { BRAND_ICONS, GENERIC_ICONS } from './iconos.mjs';

const DRAFT = process.argv.includes('--borrador');
const isPlaceholder = (text) => String(text).startsWith('[');
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'proyectos');
const home = readFileSync(join(root, 'index.html'), 'utf8');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function cardArt(nombre) {
  const h3 = home.indexOf(`<h3>${esc(nombre)}</h3>`);
  if (h3 === -1) throw new Error(`No card in index.html for "${nombre}"`);
  const start = home.lastIndexOf('<svg class="card-art"', h3);
  const end = home.indexOf('</svg>', start) + '</svg>'.length;
  if (start === -1 || end < start) throw new Error(`No card drawing for "${nombre}"`);
  return home.slice(start, end);
}

function icon(id) {
  if (BRAND_ICONS[id]) {
    return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${BRAND_ICONS[id].path}"></path></svg>`;
  }
  if (GENERIC_ICONS[id]) {
    return `<svg class="icon icon--stroke" viewBox="0 0 24 24" aria-hidden="true"><path d="${GENERIC_ICONS[id]}"></path></svg>`;
  }
  throw new Error(`Unknown icon "${id}"`);
}

const brandMark = `<svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16 2.5 27.7 9.25v13.5L16 29.5 4.3 22.75V9.25Z" fill="none" stroke="currentColor" stroke-width="2"/>
          <path d="M16 10.5 20.8 13.25v5.5L16 21.5l-4.8-2.75v-5.5Z" fill="currentColor"/>
        </svg>`;

function sheetHead(num, label, right) {
  return `<div class="sheet-head" aria-hidden="true">
        <span><span class="sheet-num">${num}</span> ${esc(label)}</span>
        <span>${esc(right)}</span>
      </div>`;
}

function page(p, index) {
  const total = PROYECTOS.length;
  const prev = PROYECTOS[(index - 1 + total) % total];
  const next = PROYECTOS[(index + 1) % total];
  const sheet = `02.${index + 1}`;
  let n = 3;
  const num = () => String(n++).padStart(2, '0');

  const ficha = p.ficha
    .filter((c) => DRAFT || !c.todo)
    .map((c) => `<div><dt>${esc(c.label)}</dt><dd${c.todo ? ' class="todo"' : ''}>${esc(c.value)}</dd></div>`)
    .join('\n          ');

  const stack = p.stack.map(([id, label]) => `<li>${icon(id)}${esc(label)}</li>`).join('\n          ');

  // Optional sections are functions so their sheet numbers follow reading order
  const flujo = () => p.flujo
    ? `
    <section class="sheet" aria-labelledby="flujo-title">
      ${sheetHead(num(), 'Flujo', 'Paso a paso')}
      <h2 id="flujo-title">${esc(p.flujo.titulo)}</h2>
      <ol class="flow-steps" role="list">
        ${p.flujo.pasos.map((s, i) => `<li${i === p.flujo.pasos.length - 1 ? ' class="is-final"' : ''}><span>${esc(s)}</span></li>`).join('\n        ')}
      </ol>${p.flujo.nota ? `\n      <p class="flow-note">${esc(p.flujo.nota)}</p>` : ''}
    </section>
`
    : '';

  const decisiones = p.decisiones
    .map(
      ([titulo, texto], i) => `<article>
          <p class="decision-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</p>
          <h3>${esc(titulo)}</h3>
          <p>${esc(texto)}</p>
        </article>`,
    )
    .join('\n        ');

  const cifras = () => p.cifras?.length
    ? `
    <section class="sheet" aria-labelledby="cifras-title">
      ${sheetHead(num(), 'En cifras', 'Medido en el código')}
      <h2 id="cifras-title" class="visually-hidden">En cifras</h2>
      <ul class="figures" role="list">
        ${p.cifras.map(([v, l]) => `<li><span class="figure-dim" aria-hidden="true"></span><span class="figure-value">${esc(v)}</span><span class="figure-label">${esc(l)}</span></li>`).join('\n        ')}
      </ul>
    </section>
`
    : '';

  const shots = p.capturas.filter((c) => DRAFT || !isPlaceholder(c));
  const capturas = () => shots.length
    ? `
    <section class="sheet" aria-labelledby="capturas-title">
      ${sheetHead(num(), 'Capturas', 'Así se ve')}
      <h2 id="capturas-title">En funcionamiento</h2>
      <div class="shots">
        ${shots.map((c) => `<figure class="shot${isPlaceholder(c) ? ' todo' : ''}"><span>${esc(c)}</span></figure>`).join('\n        ')}
      </div>
    </section>
`
    : '';

  const aprendizaje = p.aprendizaje ?? (DRAFT ? '[Dos o tres líneas tuyas: lo que aprendiste construyéndolo y qué harías distinto hoy.]' : '');
  const aprendi = () => aprendizaje
    ? `
    <section class="sheet" aria-labelledby="aprendi-title">
      ${sheetHead(num(), 'Qué aprendí', 'En primera persona')}
      <h2 id="aprendi-title" class="visually-hidden">Qué aprendí</h2>
      <blockquote class="case-quote${isPlaceholder(aprendizaje) ? ' todo' : ''}">${esc(aprendizaje)}</blockquote>
    </section>
`
    : '';

  return `<!doctype html>
<!-- Generated by scripts/generar-proyectos.mjs — edit scripts/proyectos-datos.mjs and regenerate. -->
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="dark">
  <title>${esc(p.nombre)} — Brihan Shuan Milla</title>
  <meta name="description" content="${esc(p.resumen)}">
  <meta name="theme-color" content="#0f1e38">
  <meta property="og:title" content="${esc(p.nombre)} — Brihan Shuan Milla">
  <meta property="og:description" content="${esc(p.resumen)}">
  <meta property="og:type" content="article">
  <meta property="og:locale" content="es_PE">
  <link rel="icon" href="../favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..700;1,6..96,400..700&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;1,400&display=swap">
  <link rel="stylesheet" href="../styles.css">
</head>
<body class="case-page">
  <a class="skip-link" href="#main">Saltar al contenido</a>

  <header class="site-header">
    <div class="header-inner">
      <a class="brand" href="../index.html">
        ${brandMark}
        <span class="brand-text">B. Shuan</span>
      </a>
      <nav class="case-nav" aria-label="Proyectos">
        <a href="../index.html#work">← Todos los proyectos</a>
        <a href="${next.slug}.html">Siguiente: ${esc(next.nombre)} →</a>
      </nav>
    </div>
  </header>

  <main id="main" class="case">
    <section class="case-hero" aria-labelledby="case-title">
      <p class="eyebrow">Lámina ${sheet} — Caso de estudio · ${esc(p.tipo)}</p>
      <h1 id="case-title">${esc(p.nombre)}</h1>
      <p class="case-lede">${esc(p.resumen)}</p>
      <dl class="title-block case-ficha" aria-label="Ficha del proyecto">
          ${ficha}
      </dl>
      <h2 class="case-label">Stack</h2>
      <ul class="stack-chips" role="list">
          ${stack}
      </ul>
    </section>

    <section class="case-split" aria-label="Problema y solución">
      <div>
        <p class="case-kicker">01 · ${esc(p.problema.kicker)}</p>
        <h2>${esc(p.problema.titulo)}</h2>
        <p>${esc(p.problema.texto)}</p>
      </div>
      <div>
        <p class="case-kicker">02 · La solución</p>
        <h2>${esc(p.solucion.titulo)}</h2>
        <p>${esc(p.solucion.texto)}</p>
      </div>
    </section>

    <section class="sheet" aria-labelledby="arquitectura-title">
      ${sheetHead(num(), 'Arquitectura', 'Vista simplificada')}
      <h2 id="arquitectura-title">Cómo está construido</h2>
      <p class="case-intro">${esc(p.arquitectura)}</p>
      <figure class="case-figure">
        ${cardArt(p.nombre)}
        <figcaption>
          <span>Vista simplificada. El diagrama interactivo cita el código de cada componente.</span>
          <a class="button button--primary" href="../arquitectura/${p.slug}.html">Abrir diagrama interactivo <span aria-hidden="true">→</span></a>
        </figcaption>
      </figure>
    </section>
${flujo()}
    <section class="sheet" aria-labelledby="decisiones-title">
      ${sheetHead(num(), 'Decisiones clave', 'Por qué así')}
      <h2 id="decisiones-title">Las decisiones que lo sostienen</h2>
      <div class="decision-grid">
        ${decisiones}
      </div>
    </section>
${cifras()}${capturas()}${aprendi()}
    <nav class="case-pager" aria-label="Más proyectos">
      <a href="${prev.slug}.html"><span>Proyecto anterior</span><span class="pager-name">← ${esc(prev.nombre)}</span></a>
      <a href="${next.slug}.html" class="is-next"><span>Siguiente proyecto</span><span class="pager-name">${esc(next.nombre)} →</span></a>
    </nav>
  </main>

  <footer class="site-footer">
    <div class="footer-block">
      <p><span>Dibujado por</span> Brihan Shuan Milla</p>
      <p><span>Lámina</span> ${sheet}</p>
      <p><span>Hecho con</span> HTML, CSS y un poco de JS</p>
      <p><a href="../index.html">Volver al inicio <span aria-hidden="true">↑</span></a></p>
    </div>
  </footer>
</body>
</html>
`;
}

mkdirSync(outDir, { recursive: true });
PROYECTOS.forEach((p, i) => {
  writeFileSync(join(outDir, `${p.slug}.html`), page(p, i));
  console.log(`proyectos/${p.slug}.html`);
});
