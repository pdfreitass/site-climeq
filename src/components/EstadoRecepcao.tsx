import * as React from "react"
import { cn } from "@/lib/utils"
import { estadoRecepcao } from "@/lib/climeq"

/** "Recepção aberta agora" ou "fechada", pela hora de Teresópolis. Só aparece com JavaScript. */
export default function EstadoRecepcao({ curto = false, className }: { curto?: boolean; className?: string }) {
  const [estado, setEstado] = React.useState<ReturnType<typeof estadoRecepcao> | null>(null)

  React.useEffect(() => {
    const atualizar = () => setEstado(estadoRecepcao(new Date()))
    atualizar()
    const relogio = setInterval(atualizar, 60_000)
    return () => clearInterval(relogio)
  }, [])

  if (!estado) return null

  return (
    <span
      className={cn(
        "inline-flex animate-in items-center gap-2 text-sm font-medium duration-500 fade-in-0",
        estado.aberta ? "text-primary" : "text-muted-foreground",
        className
      )}
    >
      <span className="relative flex size-2.5" aria-hidden="true">
        {estado.aberta && (
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60 [animation-duration:2s]" />
        )}
        <span className={cn("relative inline-flex size-2.5 rounded-full", estado.aberta ? "bg-primary" : "bg-muted-foreground/60")} />
      </span>
      {curto ? estado.curto : estado.texto}
    </span>
  )
}
