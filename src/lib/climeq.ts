/* Dados e textos da Climeq usados no site (vieram do site anterior: index.html e site.js). */

export const WHATSAPP = "5521989864137"
export const WHATSAPP_VISIVEL = "(21) 98986-4137"
export const TELEFONE = "+552127421431"
export const TELEFONE_VISIVEL = "(21) 2742-1431"
export const GOOGLE_MAPS = "https://www.google.com/maps?cid=7264906885671596159"
export const ROTA =
  "https://www.google.com/maps/dir/?api=1&destination=Climeq%2C%20Avenida%20Delfim%20Moreira%2C%20598%2C%20Teres%C3%B3polis%20-%20RJ"
export const MAPA_EMBED =
  "https://www.google.com/maps?q=Av.+Delfim+Moreira,+598,+V%C3%A1rzea,+Teres%C3%B3polis+-+RJ,+25953-235&output=embed"
export const INSTAGRAM = "https://www.instagram.com/clinicaclimeq/"
export const INSTAGRAM_IPE = "https://www.instagram.com/projetoipetere/"

export const MENSAGEM_GERAL = "Olá! Acessei o site da Climeq e gostaria de agendar um atendimento."

export const MENSAGENS = {
  claudia:
    "Olá! Acessei o site da Climeq e gostaria de agendar uma consulta com a Dra. Claudia Lauand. Poderiam me ajudar com os horários disponíveis?",
  ipe: "Olá! Acessei o site da Climeq e gostaria de informações sobre o Projeto Ipê, com a Alessandra Tappes.",
  pedidoExame: "Olá! Acessei o site da Climeq e gostaria de enviar um pedido médico para marcar um exame.",
  recesso: "Olá! Acessei o site da Climeq e gostaria de tirar uma dúvida ou agendar uma consulta.",
  sulamerica:
    "Olá! Acessei o site da Climeq e tenho o convênio SulAmérica. Gostaria de informações para agendar.",
}

/** Anos de clínica, confirmados pelo Pedro em dezembro de 2026. */
export const ANOS = 30
/** Registro da Dra. Claudia Lauand. Não tem RQE: o site não a pode apresentar como especialista. */
export const CRM_CLAUDIA = "CRM-RJ 52593949"

/** Páginas do site, na ordem do menu. */
export const PAGINAS = [
  { href: "/a-climeq.html", rotulo: "A Climeq" },
  { href: "/especialidades.html", rotulo: "Especialidades" },
  { href: "/exames.html", rotulo: "Exames" },
  { href: "/projeto-ipe.html", rotulo: "Projeto Ipê" },
  { href: "/estrutura.html", rotulo: "Estrutura" },
  { href: "/convenios.html", rotulo: "Convênios" },
  { href: "/contato.html", rotulo: "Contato" },
]

/** Link wa.me com a mensagem já escrita (codificada corretamente). */
export function linkWhatsApp(mensagem: string = MENSAGEM_GERAL) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem.trim())}`
}

/** Mensagem de uma especialidade: "atendimento" para terapias, senão "consulta". */
export function mensagemEspecialidade(especialidade: string, tipo: "consulta" | "atendimento" = "consulta") {
  const assunto = tipo === "atendimento" ? "o atendimento de " : "uma consulta de "
  return `Olá! Acessei o site da Climeq e gostaria de informações sobre ${assunto}${especialidade}. Poderiam me ajudar com os horários disponíveis?`
}

export function mensagemExame(exame: string) {
  return `Olá! Acessei o site da Climeq e gostaria de informações sobre a realização de ${exame} na Climeq.`
}

export function mensagemProcura(procura: string) {
  return procura.trim()
    ? `Olá! Acessei o site da Climeq e gostaria de saber se vocês atendem ${procura.trim()}.`
    : MENSAGEM_GERAL
}

/** Tira acentos e põe em minúsculas, para "coração" achar "coracao". */
export function normalizar(texto: string) {
  return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim()
}

export type Categoria = "medica" | "terapia"

export type Especialidade = {
  nome: string
  /** Nome que vai na mensagem do WhatsApp (às vezes mais curto que o título). */
  assunto: string
  cat: Categoria
  icone: string
  desc: string
  busca: string
  tipo?: "atendimento"
  /** Exames da lista EXAMES que aparecem na página da especialidade. */
  exames?: string[]
}

export const ESPECIALIDADES: Especialidade[] = [
  { nome: "Clínica Médica e Clínica Geral", assunto: "Clínica Médica", cat: "medica", icone: "stethoscope", desc: "Para adultos e toda a família, com acompanhamento de rotina.", busca: "clinico geral adulto familia check-up" },
  { nome: "Psiquiatria", assunto: "Psiquiatria", cat: "medica", icone: "brain", desc: "Acompanhamento e renovação de tratamento, presencial e on-line.", busca: "psiquiatra ansiedade depressao receita saude mental" },
  { nome: "Cardiologia", assunto: "Cardiologia", cat: "medica", icone: "heart-pulse", desc: "Consultas e exames do coração, com laudo médico.", busca: "cardiologista coracao pressao", exames: ["Eletrocardiograma (ECG)", "Ecocardiograma e Doppler do coração", "Doppler das carótidas", "Holter 24 horas", "MAPA 24 horas"] },
  { nome: "Endocrinologia", assunto: "Endocrinologia", cat: "medica", icone: "droplet", desc: "Diabetes, tireoide, emagrecimento e saúde hormonal.", busca: "endocrinologista diabetes tireoide hormonio emagrecimento" },
  { nome: "Dermatologia", assunto: "Dermatologia", cat: "medica", icone: "scan-face", desc: "Cuidados com a pele, inclusive dermatologia pediátrica.", busca: "dermatologista pele crianca infantil" },
  { nome: "Pediatria", assunto: "Pediatria", cat: "medica", icone: "baby", desc: "Cuidado com as crianças, do bebê ao adolescente.", busca: "pediatra crianca bebe adolescente infantil" },
  { nome: "Otorrinolaringologia", assunto: "Otorrinolaringologia", cat: "medica", icone: "ear", desc: "Ouvido, nariz e garganta, também para crianças.", busca: "otorrino ouvido nariz garganta crianca" },
  { nome: "Ginecologia", assunto: "Ginecologia", cat: "medica", icone: "venus", desc: "Consultas, ultrassom e preventivo.", busca: "ginecologista mulher preventivo ultrassom", exames: ["Ultrassonografias", "Preventivo"] },
  { nome: "Neurologia", assunto: "Neurologia", cat: "medica", icone: "brain-circuit", desc: "Consultas e exames como eletroencefalograma e mapeamento cerebral.", busca: "neurologista cabeca enxaqueca eeg mapeamento cerebral", exames: ["Eletroencefalograma (EEG)", "Mapeamento cerebral"] },
  { nome: "Ortopedia", assunto: "Ortopedia", cat: "medica", icone: "bone", desc: "Ossos, articulações e coluna.", busca: "ortopedista osso coluna joelho articulacao" },
  { nome: "Gastroenterologia", assunto: "Gastroenterologia", cat: "medica", icone: "utensils", desc: "Estômago, intestino e fígado.", busca: "gastro estomago intestino figado digestao" },
  { nome: "Angiologia", assunto: "Angiologia", cat: "medica", icone: "droplets", desc: "Circulação e varizes.", busca: "angiologista varizes circulacao vascular" },
  { nome: "Oftalmologia", assunto: "Oftalmologia", cat: "medica", icone: "eye", desc: "Consultas de olhos.", busca: "oftalmologista olhos visao oculos" },
  { nome: "Cirurgia Geral", assunto: "Cirurgia Geral", cat: "medica", icone: "scissors", desc: "Consulta e avaliação cirúrgica.", busca: "cirurgiao cirurgia avaliacao cirurgica" },
  { nome: "Nutrição", assunto: "Nutrição", cat: "terapia", icone: "salad", desc: "Plano alimentar personalizado, para cada fase da vida.", busca: "nutricionista dieta alimentacao emagrecimento" },
  { nome: "Psicologia", assunto: "Psicologia", cat: "terapia", icone: "message-circle-heart", desc: "Diversas abordagens (TCC, Humanista, Junguiana, Psicanálise), presencial e on-line.", busca: "psicologo terapia tcc psicanalise junguiana humanista online saude mental" },
  { nome: "Fonoaudiologia e Projeto TEA", assunto: "Fonoaudiologia e Projeto TEA", cat: "terapia", icone: "puzzle", desc: "Fonoaudiologia, neuropsicologia, terapia ocupacional e psicomotricidade.", busca: "fono fala autismo tea neuropsicologia terapia ocupacional psicomotricidade crianca", tipo: "atendimento" },
  { nome: "Fisioterapia e RPG", assunto: "Fisioterapia e RPG", cat: "terapia", icone: "person-standing", desc: "Reabilitação, postura e alívio da dor.", busca: "fisioterapeuta rpg postura dor coluna reabilitacao", tipo: "atendimento" },
  { nome: "Pilates", assunto: "Pilates", cat: "terapia", icone: "dumbbell", desc: "Fortalecimento e qualidade de vida.", busca: "pilates exercicio fortalecimento", tipo: "atendimento" },
  { nome: "Acupuntura e Auriculoterapia", assunto: "Acupuntura e Auriculoterapia", cat: "terapia", icone: "sparkles", desc: "Tratamentos complementares.", busca: "acupuntura auriculoterapia agulhas complementar", tipo: "atendimento" },
  { nome: "Massoterapia", assunto: "Massoterapia", cat: "terapia", icone: "hand-heart", desc: "Massagem e drenagem.", busca: "massagem massoterapia drenagem relaxamento", tipo: "atendimento" },
]

export type Exame = { nome: string; assunto: string; icone: string }
export type GrupoExames = { id: string; titulo: string; exames: Exame[] }

export const EXAMES: GrupoExames[] = [
  {
    id: "coracao",
    titulo: "Coração e circulação",
    exames: [
      { nome: "Eletrocardiograma (ECG)", assunto: "Eletrocardiograma (ECG)", icone: "activity" },
      { nome: "Ecocardiograma e Doppler do coração", assunto: "Ecocardiograma e Doppler do coração", icone: "heart-pulse" },
      { nome: "Doppler das carótidas", assunto: "Doppler das carótidas", icone: "audio-waveform" },
      { nome: "Holter 24 horas", assunto: "Holter 24 horas", icone: "timer" },
      { nome: "MAPA 24 horas", assunto: "MAPA 24 horas", icone: "clock" },
    ],
  },
  {
    id: "neuro",
    titulo: "Neurológicos",
    exames: [
      { nome: "Eletroencefalograma (EEG)", assunto: "Eletroencefalograma (EEG)", icone: "brain-circuit" },
      { nome: "Mapeamento cerebral", assunto: "Mapeamento cerebral", icone: "brain" },
    ],
  },
  {
    id: "imagem",
    titulo: "Imagem",
    exames: [
      { nome: "Ultrassonografias", assunto: "Ultrassonografia", icone: "scan-line" },
      { nome: "Raio X", assunto: "Raio X", icone: "bone" },
    ],
  },
  {
    id: "outros",
    titulo: "Outros exames",
    exames: [
      { nome: "Preventivo", assunto: "Preventivo", icone: "shield-check" },
      { nome: "Exames laboratoriais (coleta)", assunto: "Exames laboratoriais (coleta)", icone: "test-tube" },
    ],
  },
]

/** Endereço de uma especialidade: "Fisioterapia e RPG" vira "fisioterapia-e-rpg". */
export function slug(nome: string) {
  return normalizar(nome)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

/** Página de uma especialidade (o servidor só responde com .html no fim). */
export const paginaEspecialidade = (e: Especialidade) => `/especialidades/${slug(e.nome)}.html`

/** Feriados de data fixa (mês-dia): nacionais, do estado do Rio (23/04) e de Teresópolis (06/07 e 15/10). */
const FERIADOS = [
  "01-01", "04-21", "04-23", "05-01", "07-06", "09-07", "10-12", "10-15", "11-02", "11-15", "11-20", "12-25",
]
/** Férias coletivas: primeiro dia, último dia e volta. Depois da volta o aviso some sozinho. */
export const RECESSO = { inicio: "2026-12-24", fim: "2027-01-10", volta: "2027-01-11" }
/** Vésperas sem horário confirmado: o site pede para confirmar em vez de prometer. */
const ESPECIAIS = ["12-24", "12-31"]

const DIA_MS = 86_400_000

/** Domingo de Páscoa (cálculo gregoriano), base das datas móveis. */
function pascoa(ano: number) {
  const a = ano % 19
  const b = Math.floor(ano / 100)
  const c = ano % 100
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const n = h + l - 7 * m + 114
  return Date.UTC(ano, Math.floor(n / 31) - 1, (n % 31) + 1)
}

/** O dia tem horário normal, é feriado ou tem horário especial? (dia = meia-noite UTC da data local) */
function tipoDoDia(dia: number): "normal" | "feriado" | "especial" {
  const mesDia = new Date(dia).toISOString().slice(5, 10)
  const daPascoa = Math.round((dia - pascoa(new Date(dia).getUTCFullYear())) / DIA_MS)
  if (FERIADOS.includes(mesDia) || daPascoa === -2) return "feriado"
  // Carnaval (segunda a Quarta de Cinzas) e Corpus Christi mudam conforme o decreto de cada ano.
  if (ESPECIAIS.includes(mesDia) || [-48, -47, -46, 60].includes(daPascoa)) return "especial"
  return "normal"
}

const emRecesso = (dia: number) => {
  const data = new Date(dia).toISOString().slice(0, 10)
  return data >= RECESSO.inicio && data <= RECESSO.fim
}
const diaMes = (data: string) => `${data.slice(8)}/${data.slice(5, 7)}`
const AVISO_RECESSO = {
  aberta: false,
  texto: `Em recesso de ${diaMes(RECESSO.inicio)} a ${diaMes(RECESSO.fim)}. A recepção volta dia ${diaMes(RECESSO.volta)}, às 8h. O WhatsApp continua atendendo.`,
  curto: "Em recesso",
}

const fimDeSemana = (dia: number) => [0, 6].includes(new Date(dia).getUTCDay())

/** Recepção aberta ou fechada agora, pela hora de Teresópolis (seg a sex, 8h às 21h, menos feriados). */
export function estadoRecepcao(agora: Date) {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(agora)
  const valor = (tipo: string) => Number(partes.find((p) => p.type === tipo)?.value)
  const hoje = Date.UTC(valor("year"), valor("month") - 1, valor("day"))
  const minutos = (valor("hour") % 24) * 60 + valor("minute")
  const ABRE = 8 * 60
  const FECHA = 21 * 60

  if (emRecesso(hoje)) return AVISO_RECESSO
  const tipo = tipoDoDia(hoje)
  if (tipo === "feriado") {
    return { aberta: false, texto: "Hoje é feriado. Confirme o horário pelo WhatsApp.", curto: "Hoje é feriado" }
  }
  if (tipo === "especial" && !fimDeSemana(hoje)) {
    return { aberta: false, texto: "Hoje o horário é especial. Confirme pelo WhatsApp.", curto: "Horário especial hoje" }
  }
  if (!fimDeSemana(hoje) && minutos >= ABRE && minutos < FECHA) {
    return { aberta: true, texto: "Recepção aberta agora, até às 21h", curto: "Aberta agora" }
  }

  let proximo = minutos < ABRE ? hoje : hoje + DIA_MS
  while (fimDeSemana(proximo)) proximo += DIA_MS
  if (emRecesso(proximo)) return AVISO_RECESSO
  if (tipoDoDia(proximo) !== "normal") {
    return {
      aberta: false,
      texto: "Recepção fechada agora. Confirme o próximo horário pelo WhatsApp.",
      curto: "Fechada agora",
    }
  }
  const dias = (proximo - hoje) / DIA_MS
  const quando = dias === 0 ? "hoje" : dias === 1 ? "amanhã" : "segunda"
  return { aberta: false, texto: `Recepção fechada agora. Abre ${quando} às 8h.`, curto: "Fechada agora" }
}
