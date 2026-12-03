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
  sulamerica:
    "Olá! Acessei o site da Climeq e tenho o convênio SulAmérica. Gostaria de informações para agendar.",
}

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
}

export const ESPECIALIDADES: Especialidade[] = [
  { nome: "Clínica Médica e Clínica Geral", assunto: "Clínica Médica", cat: "medica", icone: "stethoscope", desc: "Para adultos e toda a família, com acompanhamento de rotina.", busca: "clinico geral adulto familia check-up" },
  { nome: "Psiquiatria", assunto: "Psiquiatria", cat: "medica", icone: "brain", desc: "Acompanhamento e renovação de tratamento, presencial e on-line.", busca: "psiquiatra ansiedade depressao receita saude mental" },
  { nome: "Cardiologia", assunto: "Cardiologia", cat: "medica", icone: "heart-pulse", desc: "Consultas e exames do coração, com laudo médico.", busca: "cardiologista coracao pressao" },
  { nome: "Endocrinologia", assunto: "Endocrinologia", cat: "medica", icone: "droplet", desc: "Diabetes, tireoide, emagrecimento e saúde hormonal.", busca: "endocrinologista diabetes tireoide hormonio emagrecimento" },
  { nome: "Dermatologia", assunto: "Dermatologia", cat: "medica", icone: "scan-face", desc: "Cuidados com a pele, inclusive dermatologia pediátrica.", busca: "dermatologista pele crianca infantil" },
  { nome: "Pediatria", assunto: "Pediatria", cat: "medica", icone: "baby", desc: "Cuidado com as crianças, do bebê ao adolescente.", busca: "pediatra crianca bebe adolescente infantil" },
  { nome: "Otorrinolaringologia", assunto: "Otorrinolaringologia", cat: "medica", icone: "ear", desc: "Ouvido, nariz e garganta, também para crianças.", busca: "otorrino ouvido nariz garganta crianca" },
  { nome: "Ginecologia", assunto: "Ginecologia", cat: "medica", icone: "venus", desc: "Consultas, ultrassom e preventivo.", busca: "ginecologista mulher preventivo ultrassom" },
  { nome: "Neurologia", assunto: "Neurologia", cat: "medica", icone: "brain-circuit", desc: "Consultas e exames como eletroencefalograma e mapeamento cerebral.", busca: "neurologista cabeca enxaqueca eeg mapeamento cerebral" },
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

/** Recepção aberta ou fechada agora, pela hora de Teresópolis (seg a sex, 8h às 21h). */
export function estadoRecepcao(agora: Date) {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Sao_Paulo",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(agora)
  const valor = (tipo: string) => partes.find((p) => p.type === tipo)?.value ?? ""
  const dia = valor("weekday")
  const minutos = (parseInt(valor("hour"), 10) % 24) * 60 + parseInt(valor("minute"), 10)
  const util = ["Mon", "Tue", "Wed", "Thu", "Fri"].includes(dia)
  const ABRE = 8 * 60
  const FECHA = 21 * 60
  if (util && minutos >= ABRE && minutos < FECHA) {
    return { aberta: true, texto: "Recepção aberta agora, até às 21h", curto: "Aberta agora" }
  }
  const abreHoje = util && minutos < ABRE
  const amanhaUtil = ["Mon", "Tue", "Wed", "Thu"].includes(dia)
  const quando = abreHoje ? "hoje às 8h" : amanhaUtil ? "amanhã às 8h" : "segunda às 8h"
  return { aberta: false, texto: `Recepção fechada agora. Abre ${quando}.`, curto: "Fechada agora" }
}
