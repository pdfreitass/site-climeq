# Site da Climeq

Site institucional da Climeq (Teresópolis), publicado em https://clinicaclimeq.com.br.

## Estrutura (redesenho de 02/12/2026: Astro + React + shadcn/ui)
- `src/pages/index.astro`: página única com as secções (início, A Climeq, especialidades, Projeto Ipê, exames,
  convênio, porque escolher, avaliações, contato). `src/pages/privacidade.astro` gera `privacidade.html`
  (mesmo endereço de antes).
- `src/layouts/main.astro`: cabeçalho, rodapé e as metas comuns.
- `src/lib/climeq.ts`: **todos os dados e textos** (telefones, links, mensagens prontas do WhatsApp, as 21
  especialidades, os exames, o horário da recepção). Para mudar um texto ou acrescentar uma especialidade, é aqui.
- `src/components/`: as partes interativas (ilhas React): busca das especialidades, galeria do topo, exames por
  grupo, estado da recepção, contadores, menu do celular e botão flutuante do WhatsApp. `src/components/ui/` são os
  componentes shadcn/ui (botão, cartão, abas, etc.).
- `src/styles/global.css`: cores da marca (verde-mata `#0d2b1a`, verde da cruz `#1c7c34`, amarelo do ipê só nas
  estrelas e no Projeto Ipê) e as fontes (Inter no texto, Bricolage Grotesque nos títulos, ambas OFL).
- `public/`: imagens, ícones, `robots.txt` e `sitemap.xml`, copiados tal e qual.

Sem JavaScript o site continua a funcionar: todos os links de WhatsApp já saem com a mensagem pronta no HTML.

## Trabalhar no PC
    npm install
    npm run dev        # http://localhost:4321, recarrega sozinho
    npm run build      # gera a pasta dist/ (é ela que vai para o servidor)
    npm run preview    # vê o dist/ como vai ficar no ar

## Publicar
O servidor (Hostinger, `ssh climeq`) serve o site pelo Caddy a partir de `/var/www/climeq-site`, ao lado do painel em
`painel.clinicaclimeq.com.br` (bloco `clinicaclimeq.com.br` em `/etc/caddy/Caddyfile`; não mexer no Caddyfile).
Nunca correr `instalar-servidor.sh` do outro repositório: reescreve o Caddyfile e tira o site do ar.

Antes de publicar, guardar a versão que está no ar (para poder voltar atrás):

    ssh climeq "cp -a /var/www/climeq-site /var/www/climeq-site.antes-$(date +%Y%m%d)"

Publicar o `dist/` (troca o conteúdo inteiro da pasta):

    npm run build
    tar -cf - -C dist . | ssh climeq "rm -rf /tmp/site-novo && mkdir -p /tmp/site-novo && tar -xf - -C /tmp/site-novo && rm -rf /var/www/climeq-site.novo && mv /tmp/site-novo /var/www/climeq-site.novo && chmod -R a+rX /var/www/climeq-site.novo && mv /var/www/climeq-site /var/www/climeq-site.velho && mv /var/www/climeq-site.novo /var/www/climeq-site && rm -rf /var/www/climeq-site.velho"

**Cache:** o Astro põe um código no nome de cada CSS/JS (`assets/main.XXXX.css`), por isso o navegador vai sempre
buscar a versão nova; já não é preciso trocar `?v=...` à mão.

## Histórico
- 29/11/2026: veio da pasta `site/` do repositório `Automacao_climeq`; primeiro redesenho em HTML estático.
  A cópia do site de antes ficou em `/var/www/climeq-site.antes-20261129`.
- 02/12/2026: refeito em Astro + React + shadcn/ui (mesmos textos, links e SEO; sem a marca d'água no fundo).
  Publicado no mesmo dia; a cópia do site anterior ficou em `/var/www/climeq-site.antes-20261202`.
