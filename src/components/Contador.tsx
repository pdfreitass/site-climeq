import * as React from "react"

/** Número que conta até ao valor quando aparece no ecrã (sem JavaScript, mostra o valor final). */
export default function Contador({ valor, casas = 0 }: { valor: number; casas?: number }) {
  const final = valor.toFixed(casas).replace(".", ",")
  const [texto, setTexto] = React.useState(final)
  const alvo = React.useRef<HTMLSpanElement>(null)

  React.useEffect(() => {
    const el = alvo.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const DURACAO_MS = 1400
    let quadro = 0
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        obs.disconnect()
        let inicio: number | null = null
        const passo = (t: number) => {
          inicio ??= t
          const p = Math.min((t - inicio) / DURACAO_MS, 1)
          const suave = 1 - Math.pow(1 - p, 3)
          setTexto((valor * suave).toFixed(casas).replace(".", ","))
          if (p < 1) quadro = requestAnimationFrame(passo)
        }
        quadro = requestAnimationFrame(passo)
      },
      { threshold: 0.6 }
    )
    obs.observe(el)
    return () => {
      obs.disconnect()
      cancelAnimationFrame(quadro)
    }
  }, [valor, casas])

  return (
    <span ref={alvo} className="tabular-nums">
      {texto}
    </span>
  )
}
