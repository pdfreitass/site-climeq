// Confere o site gerado em dist/. Correr depois do build: npm run build && npm test
import assert from "node:assert/strict"
import { existsSync, globSync, readFileSync } from "node:fs"
import { test } from "node:test"

const paginas = existsSync("dist")
  ? globSync("dist/**/*.html").map((f) => ({ nome: f.replaceAll("\\", "/").slice(4), html: readFileSync(f, "utf8") }))
  : []
const todos = (html, re) => [...html.matchAll(re)].map((m) => m[1])
const opcoes = { skip: paginas.length === 0 && "falta correr npm run build" }

test("links e imagens internos existem", opcoes, () => {
  for (const { nome, html } of paginas) {
    const urls = [
      ...todos(html, /(?:href|src)="(\/[^"#?]*)/g),
      ...todos(html, /srcset="([^"]+)"/gi).flatMap((s) => s.split(",").map((x) => x.trim().split(" ")[0])),
    ]
    for (const u of urls) assert.ok(existsSync(`dist${u === "/" ? "/index.html" : u}`), `${nome} aponta para ${u}`)
  }
})

test("cada página tem um só h1, título e descrição próprios, e o endereço canônico certo", opcoes, () => {
  const vistos = new Set()
  for (const { nome, html } of paginas) {
    assert.equal(todos(html, /<(h1)[ >]/g).length, 1, `h1 em ${nome}`)
    const [titulo] = todos(html, /<title>([^<]+)/g)
    const [descricao] = todos(html, /name="description" content="([^"]+)"/g)
    for (const t of [titulo, descricao]) {
      assert.ok(t && !vistos.has(t), `título ou descrição em falta ou repetido em ${nome}`)
      vistos.add(t)
    }
    const [canonico] = todos(html, /rel="canonical" href="([^"]+)"/g)
    assert.equal(canonico, `https://clinicaclimeq.com.br${nome === "/index.html" ? "/" : nome}`)
  }
})

test("toda imagem tem texto alternativo; links externos são seguros", opcoes, () => {
  for (const { nome, html } of paginas) {
    for (const img of html.match(/<img[^>]*>/g) ?? []) assert.match(img, /\balt(=|\s|>)/, `${nome}: ${img.slice(0, 90)}`)
    for (const a of html.match(/<a[^>]*target="_blank"[^>]*>/g) ?? []) assert.match(a, /rel="noopener"/, nome)
  }
})

test("o sitemap lista exatamente as páginas do site", opcoes, () => {
  const urls = todos(readFileSync("dist/sitemap.xml", "utf8"), /<loc>https:\/\/clinicaclimeq\.com\.br([^<]*)/g)
  const nomes = paginas.map((p) => (p.nome === "/index.html" ? "/" : p.nome))
  assert.deepEqual(urls.sort(), nomes.sort())
})

test("nenhum rascunho nem dado por confirmar foi para o site", opcoes, () => {
  for (const { nome, html } of paginas) assert.doesNotMatch(html, /A confirmar|mockup|lorem|corpo clínico/i, nome)
})

test("a tela do recesso está só na página inicial, com as datas e o WhatsApp", opcoes, () => {
  for (const { nome, html } of paginas) {
    const [tela] = html.match(/<dialog id="recesso"[\s\S]*?<\/dialog>/) ?? []
    if (nome !== "/index.html") {
      assert.equal(tela, undefined, nome)
      continue
    }
    const texto = tela.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ")
    assert.match(texto, /24 de dezembro a 10 de janeiro/)
    assert.match(texto, /Voltamos dia 11 de janeiro/)
    assert.match(texto, /O WhatsApp funciona normalmente/)
    assert.match(tela, /href="https:\/\/wa\.me\/5521989864137\?/)
  }
})
