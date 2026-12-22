// Trata as fotos da clínica: lê de fotos/originais (nunca altera) e grava em src/assets/fotos.
// Só recorte, balanço de branco, luz, ruído e nitidez. Nada é criado, apagado ou redesenhado.
// Correr com: npm run fotos
import { mkdir } from "node:fs/promises"
import sharp from "sharp"

const ORIGEM = "fotos/originais"
const DESTINO = "src/assets/fotos"

// saída: [original, recorte (x, y, largura, altura), ganho de R/G/B, gama (menor = abre mais as sombras)]
const TRATAR = {
  escada: ["escada.jpg", [90, 40, 790, 960], [1, 1, 1.02], 0.84],
  certificados: ["espera-certificados.jpg", [0, 290, 960, 720], [1.01, 0.99, 1.02], 0.8],
  espera: ["espera-verde.jpg", [0, 130, 960, 900], [1.03, 0.98, 1.02], 0.82],
  mural: ["sala-mural.jpg", [0, 340, 960, 720], [1, 1, 1.06], 0.76],
  "consultorio-roxo": ["consultorio-roxo.jpg", [0, 360, 960, 720], [1.01, 1, 1], 0.74],
  "consultorio-branco": ["consultorio-branco.jpg", [0, 400, 960, 720], [1, 1, 1.05], 0.74],
  "consultorio-verde": ["consultorio-verde.jpg", [0, 260, 960, 720], [1.01, 1, 1.05], 0.78],
  "consultorio-lilas": ["consultorio-lilas.jpg", [0, 410, 960, 720], [1, 1.02, 1.02], 0.78],
  fisioterapia: ["fisioterapia-1.jpg", [0, 290, 960, 800], [1.01, 1, 1.02], 0.8],
  "espaco-infantil": ["espaco-infantil.jpg", [80, 330, 880, 700], [1, 1.01, 1.05], 0.72],
  "sala-selva": ["sala-selva.jpg", [0, 370, 960, 500], [1, 1, 1.05], 0.78],
}

// já estavam boas: só o recorte (o da Dra. Claudia deixa de fora os papéis da mesa)
const RECORTAR = {
  "dra-claudia": ["dra-claudia.webp", [205, 70, 385, 478]],
  recepcao: ["recepcao-nova.jpg", [0, 0, 960, 1280]],
}

const area = ([left, top, width, height]) => ({ left, top, width, height })
const jpeg = { quality: 92, chromaSubsampling: "4:4:4", mozjpeg: true }

/** Curva de um canal: ganho, gama e um pouco de contraste nos meios-tons. */
function curva(ganho, gama) {
  return Uint8Array.from({ length: 256 }, (_, i) => {
    const x = Math.pow(Math.min(1, (i / 255) * ganho), gama)
    return Math.round(Math.min(1, x + 0.1 * (x * x * (3 - 2 * x) - x)) * 255)
  })
}

async function tratar(saida, [original, recorte, ganhos, gama]) {
  const { data, info } = await sharp(`${ORIGEM}/${original}`)
    .extract(area(recorte))
    .removeAlpha()
    .median(1)
    .raw()
    .toBuffer({ resolveWithObject: true })
  const curvas = ganhos.map((g) => curva(g, gama))
  for (let i = 0; i < data.length; i++) data[i] = curvas[i % 3][data[i]]
  await sharp(data, { raw: info })
    .modulate({ saturation: 1.04 })
    .sharpen({ sigma: 0.8, m1: 0.4, m2: 1.2 })
    .jpeg(jpeg)
    .toFile(`${DESTINO}/${saida}.jpg`)
}

await mkdir(DESTINO, { recursive: true })
await Promise.all([
  ...Object.entries(TRATAR).map(([saida, receita]) => tratar(saida, receita)),
  ...Object.entries(RECORTAR).map(([saida, [original, recorte]]) =>
    sharp(`${ORIGEM}/${original}`).extract(area(recorte)).jpeg(jpeg).toFile(`${DESTINO}/${saida}.jpg`)
  ),
])
console.log(`${Object.keys(TRATAR).length + Object.keys(RECORTAR).length} fotos em ${DESTINO}`)
