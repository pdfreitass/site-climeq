import * as React from "react"
import { MenuIcon, PhoneIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { WhatsAppIcon } from "@/components/icones"
import { linkWhatsApp, TELEFONE, TELEFONE_VISIVEL } from "@/lib/climeq"

export type ItemMenu = { href: string; rotulo: string }

/** Menu do celular: abre um painel lateral com as páginas e o WhatsApp. */
export default function MenuCelular({ itens, atual }: { itens: ItemMenu[]; atual: string }) {
  const [aberto, setAberto] = React.useState(false)

  React.useEffect(() => {
    const largo = window.matchMedia("(min-width: 1280px)")
    const fechar = (m: MediaQueryListEvent) => m.matches && setAberto(false)
    largo.addEventListener("change", fechar)
    return () => largo.removeEventListener("change", fechar)
  }, [])

  return (
    <Sheet open={aberto} onOpenChange={setAberto}>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon-lg" aria-label="Abrir menu" className="size-11 xl:hidden">
          <MenuIcon />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[86%] gap-0 p-0">
        <SheetHeader className="border-b p-5">
          <SheetTitle className="font-heading text-xl">Climeq</SheetTitle>
          <SheetDescription>Clínica Médica Multidisciplinar</SheetDescription>
        </SheetHeader>
        <nav aria-label="Páginas do site" className="flex flex-col p-3">
          {itens.map((i) => (
            <a
              key={i.href}
              href={i.href}
              aria-current={i.href === atual ? "page" : undefined}
              className="rounded-lg px-3 py-3 text-lg font-medium transition-colors hover:bg-muted aria-[current=page]:text-primary"
            >
              {i.rotulo}
            </a>
          ))}
        </nav>
        <Separator />
        <div className="flex flex-col gap-2 p-5">
          <Button asChild size="xl">
            <a href={linkWhatsApp()} target="_blank" rel="noopener">
              <WhatsAppIcon data-icon="inline-start" />
              Agendar pelo WhatsApp
            </a>
          </Button>
          <Button asChild size="xl" variant="outline">
            <a href={`tel:${TELEFONE}`}>
              <PhoneIcon data-icon="inline-start" />
              Ligar {TELEFONE_VISIVEL}
            </a>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
