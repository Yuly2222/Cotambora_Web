/* eslint-disable no-console -- script de CLI */
// Smoke test de un despliegue. Uso:
//   node scripts/smoke.mjs <url-base> [commit-esperado]
// Si existe VERCEL_AUTOMATION_BYPASS_SECRET, se envía para saltar la
// Deployment Protection de Vercel en URLs de preview/staged.
const [base, expectedCommit] = process.argv.slice(2);
if (!base) {
  console.error("Uso: node scripts/smoke.mjs <url-base> [commit-esperado]");
  process.exit(2);
}

const bypass = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;
const headers = bypass ? { "x-vercel-protection-bypass": bypass } : {};
const url = (path) => new URL(path, base).toString();

const checks = [
  ["home responde y tiene contenido", async () => {
    const res = await fetch(url("/"), { headers });
    assert(res.status === 200, `status ${res.status}`);
    assert((await res.text()).includes("Cotambora"), "falta 'Cotambora' en el HTML");
    assert(res.headers.get("content-security-policy")?.includes("nonce-"), "falta CSP con nonce");
  }],
  ["health reporta la versión esperada", async () => {
    const res = await fetch(url("/api/health"), { headers });
    assert(res.status === 200, `status ${res.status}`);
    const body = await res.json();
    assert(body.ok === true, "ok !== true");
    if (expectedCommit) assert(body.commit === expectedCommit, `commit ${body.commit} != ${expectedCommit}`);
  }],
  ["robots.txt y sitemap.xml", async () => {
    for (const path of ["/robots.txt", "/sitemap.xml"]) {
      const res = await fetch(url(path), { headers });
      assert(res.status === 200, `${path} status ${res.status}`);
    }
  }],
  ["cada servicio tiene su página", async () => {
    const xml = await (await fetch(url("/sitemap.xml"), { headers })).text();
    const paths = [...xml.matchAll(/\/servicios\/[^<]+/g)].map(([path]) => path);
    assert(paths.length > 0, "el sitemap no lista servicios");
    for (const path of paths) {
      const res = await fetch(url(path), { headers });
      assert(res.status === 200, `${path} status ${res.status}`);
    }
    const missing = await fetch(url("/servicios/no-existe"), { headers });
    assert(missing.status === 404, `servicio inexistente: status ${missing.status}`);
  }],
  ["contacto rechaza datos inválidos (no envía correo)", async () => {
    const res = await fetch(url("/api/contact"), {
      method: "POST",
      headers: { ...headers, "content-type": "application/json" },
      body: "{}",
    });
    assert(res.status === 422, `status ${res.status}`);
  }],
];

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

let failed = 0;
for (const [name, run] of checks) {
  try {
    await run();
    console.log(`ok   ${name}`);
  } catch (error) {
    failed++;
    console.error(`FAIL ${name}: ${error.message}`);
  }
}
console.log(failed ? `\n${failed} check(s) fallaron en ${base}` : `\nTodo ok en ${base}`);
process.exitCode = failed ? 1 : 0;
