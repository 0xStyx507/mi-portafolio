import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const artifact = (name) => readFile(new URL(`../out/${name}`, import.meta.url));
for (const page of ["index.html", "cloud/index.html", "ciberseguridad/index.html"]) {
  assert.ok((await artifact(page)).length > 0, `Falta la ruta estática: ${page}`);
}

const data = JSON.parse(await artifact("data.json"));
const banking = data.proyectos.find((project) => project.slug === "digital-banking-platform");
assert.ok(banking?.featured && banking.visible !== false, "La ficha de banca debe ser visible");
assert.equal(banking.repositoryUrl, undefined, "La ficha de banca no debe vincular el repositorio privado");
assert.equal(banking.demoUrl, undefined, "La ficha de banca no tiene demo pública");
assert.equal(banking.documentationUrl, undefined, "La ficha de banca no debe enlazar documentación privada");
assert.ok(!data.enlaces.some(({ url }) => url.includes("docs.google.com")), "Usar únicamente el CV público del sitio");
for (const cv of ["full-stack", "cloud", "ciberseguridad"]) {
  assert.equal((await artifact(`cv/${cv}.pdf`)).subarray(0, 5).toString(), "%PDF-", `CV inválido: ${cv}`);
}
console.log("Rutas de los perfiles, ficha de banca y tres CV públicos verificados.");

for (const slug of ["secure-service-desk", "developer-community-platform", "real-time-operations-center", "digital-banking-platform"]) {
  const html = await artifact(`proyectos/${slug}/index.html`);
  assert.ok(html.includes("Qué validé") && html.includes("Qué puedes probar"), `Caso incompleto: ${slug}`);
  if (slug === "digital-banking-platform") {
    assert.ok(!html.includes("github.com/0xStyx507/digital-banking-platform") && !/hypernova/i.test(html.toString()));
    assert.ok(!html.includes("Abrir demo simulada") && !html.includes("Ver repositorio público"));
  }
}
console.log("Cuatro casos de estudio estáticos verificados.");
