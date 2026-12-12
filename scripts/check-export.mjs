import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const exportRoot = process.argv[2] ? resolve(process.argv[2]) : fileURLToPath(new URL("../out/", import.meta.url));
const artifact = (name) => readFile(join(exportRoot, name));
for (const page of ["index.html", "cloud/index.html", "ciberseguridad/index.html"]) {
  assert.ok((await artifact(page)).length > 0, `Falta la ruta estática: ${page}`);
}

const data = JSON.parse(await artifact("data.json"));
const bankingRepo = "https://github.com/0xStyx507/digital-banking-platform-public";
const detectionRepo = "https://github.com/0xStyx507/detection-engineering-lab-public";
const privateRepoLink = /github\.com\/0xStyx507\/(?:digital-banking-platform|detection-engineering-lab)(?!-public)/i;
const banking = data.proyectos.find((project) => project.slug === "digital-banking-platform");
assert.ok(banking?.featured && banking.visible !== false, "La ficha de banca debe ser visible");
assert.equal(banking.repositoryUrl, bankingRepo, "La ficha de banca solo debe vincular la versión pública");
assert.equal(banking.demoUrl, undefined, "La ficha de banca no tiene demo pública");
assert.equal(banking.documentationUrl, undefined, "La ficha de banca no debe enlazar documentación privada");
assert.ok(!data.enlaces.some(({ url }) => url.includes("docs.google.com")), "Usar únicamente el CV público del sitio");
for (const cv of ["full-stack", "cloud", "ciberseguridad"]) {
  assert.equal((await artifact(`cv/${cv}.pdf`)).subarray(0, 5).toString(), "%PDF-", `CV inválido: ${cv}`);
}
console.log("Rutas de los perfiles, ficha de banca y tres CV públicos verificados.");

const detectionSlug = "detection-engineering-lab";
const detectionDemo = "https://detection-lab-demo-0xstyx507.famouswallaby5.chatgpt.site/";
const detection = data.proyectos.find(({ slug }) => slug === detectionSlug);
assert.equal(detection?.demoUrl, detectionDemo);
assert.equal(detection?.repositoryUrl, detectionRepo);
assert.equal(detection?.documentationUrl, undefined);

for (const slug of ["secure-service-desk", "developer-community-platform", "real-time-operations-center", "digital-banking-platform", detectionSlug]) {
  const html = (await artifact(`proyectos/${slug}/index.html`)).toString();
  assert.ok(!privateRepoLink.test(html) && !/hypernova/i.test(html), `Referencia privada en ${slug}`);
  assert.ok(html.includes("Qué validé") && html.includes("Qué puedes probar"), `Caso incompleto: ${slug}`);
  if (slug === detectionSlug) {
    assert.ok(html.includes(`href="${detectionDemo}"`) && html.includes("datos ficticios"));
    assert.ok(html.includes(`href="${detectionRepo}"`) && !html.includes("Ver evidencia en GitHub Actions"));
  }
  if (slug === "digital-banking-platform") {
    assert.ok(html.includes(`href="${bankingRepo}"`) && html.includes("datos ficticios en memoria") && html.includes("No hay demo alojada"));
    assert.ok(!html.includes("Abrir demo simulada"));
  }
}
console.log("Cinco casos de estudio estáticos verificados.");

const skillCoverage = {
  "full-stack": [
    "Diseño, desarrollo e integración de APIs",
    "Arquitectura modular y distribuida",
    "Diseño de código mantenible",
    "Sistemas en tiempo real y asíncronos",
    "Pruebas y calidad"
  ],
  "cloud": [
    "Operación en AWS",
    "CI/CD y publicación",
    "Infraestructura como código",
    "Observabilidad y rendimiento"
  ],
  "ciberseguridad": [
    "Monitoreo y análisis de eventos",
    "Autorización y operaciones sensibles",
    "Auditoría y protección de datos",
    "Vulnerabilidades y DevSecOps"
  ]
};
for (const [profile, expected] of Object.entries(skillCoverage)) {
  const groups = data.skills?.[profile];
  assert.ok(Array.isArray(groups), `Faltan habilidades de ${profile}`);
  const titles = new Set(groups.map(({ titulo }) => titulo));
  assert.equal(titles.size, groups.length);
  for (const title of expected) assert.ok(titles.has(title), `Falta "${title}" en ${profile}`);
}
console.log("Habilidades distintas por perfil verificadas.");

for (const [route, profile, title] of [
  ["index.html", "Full Stack", "Ingeniero de Software Full Stack"],
  ["cloud/index.html", "Cloud", "Cloud Engineer Jr."],
  ["ciberseguridad/index.html", "Ciberseguridad", "Analista de Ciberseguridad y Monitoreo"],
]) {
  const html = (await artifact(route)).toString();
  const text = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "").replace(/<!--.*?-->/g, "");
  assert.ok(text.includes(title) && text.includes(`Habilidades · ${profile}`), `Falta contenido prerenderizado: ${route}`);
  assert.ok(text.includes(`Descargar CV ${profile} (PDF)`), `Falta el enlace al CV: ${route}`);
  assert.equal(text.split(`Habilidades · ${profile}`).length - 1, 1, `Bloque de habilidades duplicado: ${route}`);
  assert.ok(!text.includes("Fortalezas · ") && !text.includes("resumen-tecnico"), `Bloque redundante: ${route}`);
  assert.ok(text.indexOf('id="skills"') > 0 && text.indexOf('id="skills"') < text.indexOf('id="proyectos"'), `Orden incorrecto: ${route}`);
  if (profile === "Ciberseguridad") assert.ok(text.includes("Real-Time Operations Center"), "Falta el caso de tiempo real en Ciberseguridad");
  assert.equal(text.includes("Detection Engineering Lab"), profile === "Ciberseguridad");
  assert.equal(text.includes(`href="${detectionRepo}"`), profile === "Ciberseguridad");
  assert.ok(text.includes(`href="${bankingRepo}"`), `Falta el repositorio público de banca: ${route}`);
  assert.ok(!privateRepoLink.test(html), `Referencia privada en ${route}`);
  if (profile === "Ciberseguridad") {
    assert.ok(text.includes(`href="${detectionDemo}"`));
    assert.ok(text.includes(`href="/mi-portafolio/proyectos/${detectionSlug}/"`) || text.includes(`href="/proyectos/${detectionSlug}/"`));
  }
  if (profile === "Full Stack") assert.ok(text.includes("ColegioAdmin"), "Falta ColegioAdmin en el catálogo");
  assert.ok(!text.includes("Error al cargar datos") && !text.includes("Cargando..."), `Estado de carga exportado: ${route}`);
}
console.log("Los tres perfiles tienen su contenido en HTML sin depender de la descarga del JSON.");

const [api, architecture, oop] = data.skills["full-stack"];
assert.ok(api.descripcion.includes("implemento"));
for (const tag of ["Microservicios", "Despliegue multiimagen", "Diseño multizona"]) {
  assert.ok(architecture.herramientas.includes(tag), `Falta ${tag}`);
}
assert.ok(oop.herramientas.includes("POO") && oop.herramientas.includes("Inyección de dependencias"));

for (const palette of ["normal", "oscuro", "amber-terminal", "cyber-magenta", "averno"]) {
  const svg = (await artifact(`brand/${palette}.svg`)).toString();
  assert.ok(svg.includes('viewBox="0 0 64 64"') && svg.includes("0xStyx507"), `Portal inválido: ${palette}`);
}
for (const page of ["index.html", "cloud/index.html", "ciberseguridad/index.html", "proyectos/secure-service-desk/index.html"]) {
  const html = (await artifact(page)).toString();
  assert.match(html, /<link rel="icon" href="(?:\/mi-portafolio)?\/brand\/normal\.svg"/, `Falta el favicon inicial en ${page}`);
}
console.log("Portal exportado para las cinco apariencias y favicon inicial verificado.");

const captures = [
  "secure-service-desk", "developer-community-platform", "real-time-operations-center",
  "digital-banking-platform", "detection-engineering-lab",
];
for (const slug of captures) {
  const bytes = await artifact(`assets/projects/${slug}.webp`);
  assert.equal(bytes.subarray(0, 4).toString(), "RIFF", `Captura inválida: ${slug}`);
  assert.equal(bytes.subarray(8, 12).toString(), "WEBP", `No es WebP: ${slug}`);
  assert.ok(bytes.length < 120_000, `Captura demasiado pesada: ${slug}`);
}
for (const [page, titles] of [
  ["index.html", ["Secure Service Desk", "Developer Community Platform", "Real-Time Operations Center"]],
  ["cloud/index.html", ["Secure Service Desk", "Real-Time Operations Center"]],
  ["ciberseguridad/index.html", ["Secure Service Desk", "Real-Time Operations Center", "Detection Engineering Lab"]],
]) {
  const html = (await artifact(page)).toString();
  const text = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  assert.match(text, /href="#proyectos"[^>]*>\s*Ver proyectos y demos/);
  for (const title of titles) assert.ok(text.includes(`aria-label="Probar demo de ${title}"`), `Falta demo de ${title} en ${page}`);
  assert.ok(!text.includes('aria-label="Probar demo de Digital Banking Platform"'), "Banca no tiene demo alojada");
  assert.ok(text.includes("Captura del laboratorio local"), "La captura de banca tiene que distinguirse de una demo");
}
console.log("Acceso a proyectos, llamadas a probar demos y capturas reales comprobados.");
