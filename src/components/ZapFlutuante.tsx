import * as React from "react"
import { cn } from "@/lib/utils"
import { WhatsAppIcon } from "@/components/icones"
import { linkWhatsApp } from "@/lib/climeq"

/** Botão do WhatsApp que aparece depois de passar o topo da página. */
export default function ZapFlutuante() {
  const [mostrar, setMostrar] = React.useState(false)

  React.useEffect(() => {
    const hero = document.getElementById("inicio")
    if (!hero) return
    const obs = new IntersectionObserver(([e]) => setMostrar(!e.isIntersecting), { rootMargin: "-120px 0px 0px 0px" })
    obs.observe(hero)
    return () => obs.disconnect()
  }, [])

  return (
    <a
      href={linkWhatsApp()}
      target="_blank"
      rel="noopener"
      aria-label="Agendar pelo WhatsApp"
      tabIndex={mostrar ? 0 : -1}
      className={cn(
        "fixed right-4 bottom-4 z-40 inline-flex h-14 items-center gap-2 rounded-full bg-primary pr-5 pl-4 font-semibold text-primary-foreground shadow-[0_12px_30px_-10px_rgb(13_43_26/0.6)] transition-all duration-300 hover:bg-[color-mix(in_oklch,var(--primary),black_12%)] sm:right-6 sm:bottom-6",
        mostrar ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      )}
    >
      <WhatsAppIcon className="size-6" />
      <span>WhatsApp</span>
    </a>
  )
}
