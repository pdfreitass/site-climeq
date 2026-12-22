import type { APIRoute } from "astro"
import { ESPECIALIDADES, PAGINAS, paginaEspecialidade } from "@/lib/climeq"

/** Gerado das mesmas listas do menu e das especialidades: página nova entra sozinha. */
export const GET: APIRoute = ({ site }) => {
  const caminhos = ["/", ...PAGINAS.map((p) => p.href), ...ESPECIALIDADES.map(paginaEspecialidade), "/privacidade.html"]
  const urls = caminhos.map((c) => `  <url><loc>${new URL(c, site).href}</loc></url>`).join("\n")
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml" } }
  )
}
