// Aviso "aberta agora / fechada agora" da recepção. Correr com: npm test
import assert from "node:assert/strict"
import { test } from "node:test"
import { estadoRecepcao, ESPECIALIDADES, EXAMES, slug } from "../src/lib/climeq.ts"

const em = (dataHora) => estadoRecepcao(new Date(`${dataHora}:00-03:00`))

test("dia útil: aberta das 8h às 21h", () => {
  assert.equal(em("2026-12-22T10:00").aberta, true)
  assert.equal(em("2026-12-22T07:59").texto, "Recepção fechada agora. Abre hoje às 8h.")
  assert.equal(em("2026-12-22T21:00").aberta, false)
})

test("fora do horário: diz quando abre", () => {
  assert.equal(em("2026-12-21T21:30").texto, "Recepção fechada agora. Abre amanhã às 8h.")
  assert.equal(em("2026-12-19T10:00").texto, "Recepção fechada agora. Abre segunda às 8h.")
  assert.equal(em("2026-12-20T10:00").texto, "Recepção fechada agora. Abre amanhã às 8h.")
})

test("feriado nunca aparece como aberta", () => {
  for (const dia of ["2027-12-25", "2028-01-01", "2027-03-26", "2027-04-21", "2027-04-23", "2027-09-07"]) {
    const e = em(`${dia}T10:00`)
    assert.equal(e.aberta, false, dia)
    assert.equal(e.texto, "Hoje é feriado. Confirme o horário pelo WhatsApp.", dia)
  }
})

test("24 e 31 de dezembro: horário a confirmar", () => {
  for (const dia of ["2027-12-24", "2027-12-31"]) {
    const e = em(`${dia}T10:00`)
    assert.equal(e.aberta, false, dia)
    assert.equal(e.texto, "Hoje o horário é especial. Confirme pelo WhatsApp.", dia)
  }
})

test("recesso de 24/12/2026 a 10/01/2027: fechada, e diz o dia da volta", () => {
  const aviso = "Em recesso de 24/12 a 10/01. A recepção volta dia 11/01, às 8h. O WhatsApp continua atendendo."
  assert.equal(em("2026-12-23T20:59").aberta, true)
  for (const quando of ["2026-12-23T21:30", "2026-12-24T00:00", "2026-12-25T10:00", "2027-01-01T10:00", "2027-01-06T10:00", "2027-01-10T23:59"]) {
    const e = em(quando)
    assert.equal(e.aberta, false, quando)
    assert.equal(e.texto, aviso, quando)
  }
  assert.equal(em("2027-01-11T07:00").texto, "Recepção fechada agora. Abre hoje às 8h.")
  assert.equal(em("2027-01-11T08:00").aberta, true)
})

test("véspera de feriado, depois de fechar: não promete abrir amanhã", () => {
  assert.equal(em("2027-12-23T21:30").texto, "Recepção fechada agora. Confirme o próximo horário pelo WhatsApp.")
  assert.equal(em("2027-03-25T22:00").texto, "Recepção fechada agora. Confirme o próximo horário pelo WhatsApp.")
})

test("os exames citados nas especialidades existem na lista de exames", () => {
  const nomes = EXAMES.flatMap((g) => g.exames.map((x) => x.nome))
  for (const x of ESPECIALIDADES.flatMap((e) => e.exames ?? [])) assert.ok(nomes.includes(x), x)
})

test("cada especialidade tem um endereço próprio e limpo", () => {
  const slugs = ESPECIALIDADES.map((e) => slug(e.nome))
  assert.equal(new Set(slugs).size, ESPECIALIDADES.length)
  for (const s of slugs) assert.match(s, /^[a-z0-9]+(-[a-z0-9]+)*$/)
  assert.equal(slug("Fisioterapia e RPG"), "fisioterapia-e-rpg")
})
