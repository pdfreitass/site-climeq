import { ChevronRightIcon } from "lucide-react"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ICONES } from "@/components/icones"
import { EXAMES, linkWhatsApp, mensagemExame } from "@/lib/climeq"

/** Exames por grupo. Todos os grupos vão no HTML (forceMount); só o escolhido aparece. */
export default function Exames() {
  return (
    <Tabs defaultValue={EXAMES[0].id} className="min-w-0 gap-4">
      <TabsList className="h-auto! w-full justify-start gap-1 overflow-x-auto rounded-xl p-1 [scrollbar-width:none]">
        {EXAMES.map((g) => (
          <TabsTrigger key={g.id} value={g.id} className="h-10 flex-none rounded-lg px-4 text-[0.95rem]">
            {g.titulo}
            <span className="text-xs text-muted-foreground tabular-nums">{g.exames.length}</span>
          </TabsTrigger>
        ))}
      </TabsList>
      {EXAMES.map((g) => (
        <TabsContent key={g.id} value={g.id} forceMount className="data-[state=inactive]:hidden">
          <ul className="flex flex-col divide-y overflow-hidden rounded-2xl border bg-card">
            {g.exames.map((ex) => {
              const Icone = ICONES[ex.icone]
              return (
                <li key={ex.nome} className="animate-in duration-300 fade-in-0 slide-in-from-bottom-1">
                  <a
                    href={linkWhatsApp(mensagemExame(ex.assunto))}
                    target="_blank"
                    rel="noopener"
                    aria-label={`Pedir informações sobre ${ex.nome} pelo WhatsApp`}
                    className="group/ex flex items-center gap-4 px-5 py-4 transition-colors hover:bg-muted"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                      {Icone && <Icone className="size-5" aria-hidden="true" />}
                    </span>
                    <span className="flex-1 text-base font-medium">{ex.nome}</span>
                    <span className="hidden text-sm font-medium text-primary sm:inline">Informações</span>
                    <ChevronRightIcon
                      className="size-5 text-primary transition-transform group-hover/ex:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              )
            })}
          </ul>
        </TabsContent>
      ))}
    </Tabs>
  )
}
