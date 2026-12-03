import * as React from "react"
import { ArrowRightIcon, SearchIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { ICONES, WhatsAppIcon } from "@/components/icones"
import {
  ESPECIALIDADES,
  linkWhatsApp,
  mensagemEspecialidade,
  mensagemProcura,
  normalizar,
  type Categoria,
} from "@/lib/climeq"

type Filtro = "todas" | Categoria

const TEXTOS = ESPECIALIDADES.map((e) => normalizar(`${e.nome} ${e.desc} ${e.busca}`))

/** Busca e filtro das especialidades. Os atalhos do topo mandam o evento "climeq:procurar". */
export default function Especialidades() {
  const [busca, setBusca] = React.useState("")
  const [filtro, setFiltro] = React.useState<Filtro>("todas")
  const campo = React.useRef<HTMLInputElement>(null)

  React.useEffect(() => {
    function aoProcurar(e: Event) {
      const termo = (e as CustomEvent<string>).detail ?? ""
      setFiltro("todas")
      setBusca(termo)
    }
    const pendente = (window as unknown as { climeqProcura?: string }).climeqProcura
    if (pendente) setBusca(pendente)
    window.addEventListener("climeq:procurar", aoProcurar)
    return () => window.removeEventListener("climeq:procurar", aoProcurar)
  }, [])

  const termos = normalizar(busca).split(/\s+/).filter(Boolean)
  const visiveis = ESPECIALIDADES.filter((e, i) => {
    const naCategoria = filtro === "todas" || e.cat === filtro
    return naCategoria && termos.every((t) => TEXTOS[i].includes(t))
  })

  const contagem = visiveis.length === 1 ? "1 especialidade" : `${visiveis.length} especialidades`

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <InputGroup className="h-12 rounded-xl bg-card md:max-w-md">
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
          <InputGroupInput
            ref={campo}
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Procure: coração, tireoide, pilates…"
            aria-label="Procurar especialidade"
            aria-describedby="esp-contagem"
            autoComplete="off"
            className="text-base"
          />
          {busca && (
            <InputGroupAddon align="inline-end">
              <InputGroupButton
                size="icon-xs"
                aria-label="Limpar a busca"
                onClick={() => {
                  setBusca("")
                  campo.current?.focus()
                }}
              >
                <XIcon />
              </InputGroupButton>
            </InputGroupAddon>
          )}
        </InputGroup>

        <ToggleGroup
          type="single"
          value={filtro}
          onValueChange={(v) => v && setFiltro(v as Filtro)}
          variant="outline"
          size="lg"
          spacing={1}
          aria-label="Filtrar por tipo"
          className="w-full flex-wrap md:w-fit"
        >
          <ToggleGroupItem value="todas">Todas</ToggleGroupItem>
          <ToggleGroupItem value="medica">Médicas</ToggleGroupItem>
          <ToggleGroupItem value="terapia">Saúde e terapias</ToggleGroupItem>
        </ToggleGroup>
      </div>

      <p id="esp-contagem" aria-live="polite" className="text-sm text-muted-foreground">
        {contagem}
      </p>

      {visiveis.length > 0 ? (
        <ul className="grid gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {visiveis.map((e) => {
            const Icone = ICONES[e.icone]
            const acao = e.tipo === "atendimento" ? "Agendar atendimento" : "Agendar consulta"
            return (
              <li key={e.nome} className="flex animate-in bg-card duration-300 fade-in-0">
                {/* O cartão inteiro abre o WhatsApp com a mensagem da especialidade. */}
                <a
                  href={linkWhatsApp(mensagemEspecialidade(e.assunto, e.tipo ?? "consulta"))}
                  target="_blank"
                  rel="noopener"
                  aria-label={`${acao} de ${e.assunto} pelo WhatsApp`}
                  className="group/esp flex w-full items-start gap-4 p-4 transition-colors outline-none hover:bg-[color-mix(in_oklch,var(--card),var(--secondary)_70%)] focus-visible:bg-secondary focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset sm:p-5"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary transition-[transform,background-color,color] duration-300 group-hover/esp:-rotate-6 group-hover/esp:bg-primary group-hover/esp:text-primary-foreground">
                    {Icone && <Icone className="size-5" aria-hidden="true" />}
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <h3 className="text-lg leading-snug font-semibold">{e.nome}</h3>
                    <span className="text-sm text-muted-foreground">{e.desc}</span>
                    <span className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                      <WhatsAppIcon className="size-4" />
                      {acao}
                      <ArrowRightIcon
                        className="size-4 -translate-x-1 opacity-0 transition-all duration-300 group-hover/esp:translate-x-0 group-hover/esp:opacity-100"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </a>
              </li>
            )
          })}
        </ul>
      ) : (
        <Empty className="border bg-card">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <SearchIcon />
            </EmptyMedia>
            <EmptyTitle>Não encontramos essa especialidade na lista.</EmptyTitle>
            <EmptyDescription>Pergunte à recepção: ela diz se atendemos e indica o profissional certo.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button asChild size="xl">
              <a href={linkWhatsApp(mensagemProcura(busca))} target="_blank" rel="noopener">
                <WhatsAppIcon data-icon="inline-start" />
                Perguntar pelo WhatsApp
              </a>
            </Button>
          </EmptyContent>
        </Empty>
      )}
    </div>
  )
}
