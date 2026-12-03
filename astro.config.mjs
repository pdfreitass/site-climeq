// @ts-check

import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "astro/config"
import react from "@astrojs/react"

// https://astro.build/config
export default defineConfig({
  site: "https://clinicaclimeq.com.br",
  // privacidade.html continua com o mesmo endereço do site anterior
  build: { format: "file", assets: "assets" },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [react()],
})
