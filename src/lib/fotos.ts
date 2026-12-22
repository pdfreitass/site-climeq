/* Fotos reais da clínica, já tratadas (npm run fotos). O texto alternativo mora aqui, num lugar só. */
import type { ImageMetadata } from "astro"
import certificados from "@/assets/fotos/certificados.jpg"
import consultorioBranco from "@/assets/fotos/consultorio-branco.jpg"
import consultorioLilas from "@/assets/fotos/consultorio-lilas.jpg"
import consultorioRoxo from "@/assets/fotos/consultorio-roxo.jpg"
import consultorioVerde from "@/assets/fotos/consultorio-verde.jpg"
import draClaudia from "@/assets/fotos/dra-claudia.jpg"
import escada from "@/assets/fotos/escada.jpg"
import espacoInfantil from "@/assets/fotos/espaco-infantil.jpg"
import espera from "@/assets/fotos/espera.jpg"
import fisioterapia from "@/assets/fotos/fisioterapia.jpg"
import mural from "@/assets/fotos/mural.jpg"
import recepcao from "@/assets/fotos/recepcao.jpg"
import salaSelva from "@/assets/fotos/sala-selva.jpg"

type Foto = { src: ImageMetadata; alt: string; legenda: string }

export const FOTOS = {
  recepcao: { src: recepcao, alt: "Recepção da Climeq, com balcão e a logo na parede", legenda: "Recepção" },
  draClaudia: { src: draClaudia, alt: "Dra. Claudia Lauand no consultório da Climeq", legenda: "Dra. Claudia Lauand" },
  escada: { src: escada, alt: "Escada da entrada da Climeq, com as especialidades escritas nos degraus", legenda: "Escada da entrada" },
  mural: { src: mural, alt: "Sala de atendimento da Climeq, com poltrona e mural de paisagem ao pôr do sol", legenda: "Sala de atendimento" },
  espacoInfantil: { src: espacoInfantil, alt: "Espaço infantil da Climeq, com tatame colorido e brinquedos", legenda: "Espaço infantil" },
  salaSelva: { src: salaSelva, alt: "Sala infantil da Climeq, com mural de animais da selva", legenda: "Sala infantil" },
  fisioterapia: { src: fisioterapia, alt: "Sala de fisioterapia da Climeq, com maca e espaldar", legenda: "Sala de fisioterapia" },
  espera: { src: espera, alt: "Sala de espera da Climeq, com cadeiras verdes e televisão", legenda: "Sala de espera" },
  certificados: { src: certificados, alt: "Sala de espera da Climeq, com certificados na parede", legenda: "Sala de espera" },
  consultorioRoxo: { src: consultorioRoxo, alt: "Consultório da Climeq, com mesa, maca e parede roxa", legenda: "Consultório" },
  consultorioVerde: { src: consultorioVerde, alt: "Consultório da Climeq, com mesa, maca e parede verde", legenda: "Consultório" },
  consultorioLilas: { src: consultorioLilas, alt: "Consultório da Climeq, com mesa de atendimento e parede lilás", legenda: "Consultório" },
  consultorioBranco: { src: consultorioBranco, alt: "Consultório da Climeq, com mesa branca e armário", legenda: "Consultório" },
} satisfies Record<string, Foto>

export type NomeFoto = keyof typeof FOTOS
