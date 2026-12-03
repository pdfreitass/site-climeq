import * as React from "react"
import { cn } from "@/lib/utils"

const FOTOS = [
  { src: "/img/atendimento.webp", alt: "Médica em atendimento num consultório da Climeq", legenda: "Consultório médico" },
  { src: "/img/consultorio.webp", alt: "Consultório da Climeq, com mesa e maca", legenda: "Consultório da clínica" },
  { src: "/img/fisioterapia.webp", alt: "Sala de fisioterapia da Climeq, com espaldar e materiais de exercício", legenda: "Sala de fisioterapia" },
  { src: "/img/sala-tea.webp", alt: "Sala de atendimento infantil da Climeq, com brinquedos e poltrona", legenda: "Sala de atendimento infantil" },
]

const INTERVALO_MS = 5000

/** Fotos da clínica a passar a cada 5 s; pausa com o rato por cima, com o foco ou com o separador escondido. */
export default function Galeria() {
  const [atual, setAtual] = React.useState(0)
  const [pausada, setPausada] = React.useState(false)
  const [progresso, setProgresso] = React.useState(0)

  React.useEffect(() => {
    const menosMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (menosMovimento || pausada) return
    const inicio = performance.now() - progresso * INTERVALO_MS
    let quadro = 0
    function passo(t: number) {
      if (document.hidden) {
        quadro = requestAnimationFrame(passo)
        return
      }
      const p = (t - inicio) / INTERVALO_MS
      if (p >= 1) {
        setProgresso(0)
        setAtual((a) => (a + 1) % FOTOS.length)
        return
      }
      setProgresso(p)
      quadro = requestAnimationFrame(passo)
    }
    quadro = requestAnimationFrame(passo)
    return () => cancelAnimationFrame(quadro)
    // o progresso só conta no arranque de cada foto
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [atual, pausada])

  function escolher(n: number) {
    setProgresso(0)
    setAtual(n)
  }

  return (
    <div
      className="relative"
      aria-roledescription="carrossel"
      aria-label="Fotos da clínica"
      onMouseEnter={() => setPausada(true)}
      onMouseLeave={() => setPausada(false)}
      onFocus={() => setPausada(true)}
      onBlur={() => setPausada(false)}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-mata shadow-[0_30px_60px_-30px_rgb(13_43_26/0.55)] lg:aspect-[5/4]">
        {FOTOS.map((f, n) => (
          <img
            key={f.src}
            src={f.src}
            alt={f.alt}
            width={680}
            height={382}
            loading={n === 0 ? "eager" : "lazy"}
            fetchPriority={n === 0 ? "high" : undefined}
            aria-hidden={n !== atual}
            className={cn(
              "absolute inset-0 size-full object-cover transition-[opacity,scale] duration-[900ms] ease-out",
              n === atual ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
            )}
          />
        ))}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-mata/80 to-transparent" />
        <p aria-live="polite" className="absolute bottom-4 left-5 text-sm font-medium text-white">
          {FOTOS[atual].legenda}
        </p>
      </div>

      <div role="group" aria-label="Escolher foto" className="mt-4 flex gap-2">
        {FOTOS.map((f, n) => (
          <button
            key={f.src}
            type="button"
            onClick={() => escolher(n)}
            aria-label={`Foto ${n + 1} de ${FOTOS.length}: ${f.legenda}`}
            aria-pressed={n === atual}
            className="group/ponto relative h-11 flex-1 cursor-pointer"
          >
            <span className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 overflow-hidden rounded-full bg-border transition-colors group-hover/ponto:bg-input">
              <span
                className="block h-full rounded-full bg-primary"
                style={{ width: n === atual ? `${Math.max(progresso, pausada ? 1 : 0) * 100}%` : n < atual ? "100%" : "0%" }}
              />
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
