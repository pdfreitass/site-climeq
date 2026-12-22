import * as React from "react"
import { SearchIcon, XIcon } from "lucide-react"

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
  paginaEspecialidade,
  type Categoria,
} from "@/lib/climeq"

type Filtro = "todas" | Categoria

const TEXTOS = ESPECIALIDADES.map((e) => normalizar(`${e.nome} ${e.desc} ${e.busca}`))

/** Busca e filtro das especialidades. */
export default function Especialidades() {
  const [busca, setBusca] = React.useState("")
  const [filtro, setFiltro] = React.useState<Filtro>("todas")
  const campo = React.useRef<HTMLInputElement>(null)

  const termos = normalizar(busca).split(/\s+/).filter(Boolean)
  const visiveis = ESPECIALIDADES.filter((e, i) => {
    const naCategoria = filtro === "todas" || e.cat === filtro
    return naCategoria && termos.every((t) => TEXTOS[i].includes(t))
  })

  const contagem = visiveis.length === 1 ? "1 especialidade" : `${visiveis.length} especialidades`

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <InputGroup className="h-13 flex-1 rounded-xl bg-card md:h-13">
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
          <InputGroupInput
            ref={campo}
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Procure: coração, tireoide, ansiedade…"
            aria-label="Procurar especialidade"
            aria-describedby="esp-contagem"
            autoComplete="off"
            className="text-base"
          />
          {busca && (
            <InputGroupAddon align="inline-end">
              <InputGroupButton
                size="icon-sm"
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
          spacing={2}
          aria-label="Filtrar por tipo"
          className="flex-wrap [&>*]:h-13 [&>*]:rounded-xl [&>*]:px-4.5 [&>*]:text-base [&>[data-state=on]]:border-mata [&>[data-state=on]]:bg-mata [&>[data-state=on]]:text-white"
        >
          <ToggleGroupItem value="todas">Todas</ToggleGroupItem>
          <ToggleGroupItem value="medica">Médicas</ToggleGroupItem>
          <ToggleGroupItem value="terapia">Terapias</ToggleGroupItem>
        </ToggleGroup>
      </div>

      <p id="esp-contagem" aria-live="polite" className="text-muted-foreground">
        {contagem}
      </p>

      {visiveis.length > 0 ? (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visiveis.map((e) => {
            const Icone = ICONES[e.icone]
            return (
              <li
                key={e.nome}
                className="flex flex-col gap-2 rounded-[14px] border bg-card p-6 transition-[border-color,box-shadow] duration-200 hover:border-primary hover:shadow-[0_14px_30px_-22px_rgb(13_43_26/0.6)]"
              >
                {Icone && <Icone className="mb-1.5 size-7 text-primary" aria-hidden="true" />}
                <h2 className="titulo-3">{e.nome}</h2>
                <p className="text-[0.97rem] text-muted-foreground">{e.desc}</p>
                <p className="mt-auto flex gap-5 text-[0.95rem]">
                  <a
                    className="elo"
                    href={linkWhatsApp(mensagemEspecialidade(e.assunto, e.tipo))}
                    target="_blank"
                    rel="noopener"
                    aria-label={`Agendar ${e.assunto} pelo WhatsApp`}
                  >
                    Agendar
                  </a>
                  <a className="elo" href={paginaEspecialidade(e)} aria-label={`Saber mais sobre ${e.nome}`}>
                    Saber mais
                  </a>
                </p>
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
