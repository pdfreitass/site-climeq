# Site da Climeq

Site institucional da Climeq (Teresópolis), publicado em https://clinicaclimeq.com.br.

## Estrutura (Astro + React + shadcn/ui)
- `src/pages/`: uma página por aba. `index.astro` é a Home; `a-climeq`, `especialidades`, `exames`, `projeto-ipe`,
  `estrutura`, `convenios`, `contato` e `privacidade` geram `nome.html`. `especialidades/[slug].astro` gera uma página
  para cada especialidade e `sitemap.xml.ts` gera o sitemap. Os links levam sempre `.html`: o servidor não responde sem.
- `src/layouts/main.astro`: cabeçalho, rodapé, botão flutuante do WhatsApp e as metas comuns (SEO e Open Graph).
- `src/lib/climeq.ts`: **os dados** (telefones, links, menu, mensagens do WhatsApp, as 21 especialidades, os exames, o
  horário da recepção e os feriados). Especialidade nova entra aqui e ganha página, busca e sitemap sozinha.
- `src/components/`: as peças. **Todo botão de agendar é o `BotaoZap.astro`**: para trocar por uma agenda on-line
  (ex.: Amplimed), começa-se por ali. `src/components/ui/` são os componentes shadcn/ui.
- `src/styles/global.css`: cores da marca, fontes (Inter no texto, Bricolage Grotesque nos títulos, ambas OFL) e a
  escala de títulos (`titulo-1`, `titulo-2`, `titulo-3`).
- `public/`: ícones, logos e `robots.txt`, copiados tal e qual.

## Fotos
Os originais ficam em `fotos/originais/`, **só no PC** (fora do Git: algumas mostram papéis com possíveis dados de
pacientes) e nunca são alterados. `npm run fotos` lê os originais e grava as versões tratadas em `src/assets/fotos/`:
só recorte, luz, cor, ruído e nitidez. O texto alternativo de cada foto está em `src/lib/fotos.ts`. No build, o Astro
gera AVIF e WebP em vários tamanhos.

Sem JavaScript o site continua a funcionar: todos os links de WhatsApp já saem com a mensagem pronta no HTML.

## Trabalhar no PC
    npm install
    npm run dev        # http://localhost:4321, recarrega sozinho
    npm run build      # gera a pasta dist/ (é ela que vai para o servidor)
    npm run preview    # vê o dist/ como vai ficar no ar
    npm test           # horário e feriados; e, depois do build, links, títulos e sitemap de todas as páginas

## Publicar
O servidor (Hostinger, `ssh climeq`) serve o site pelo Caddy a partir de `/var/www/climeq-site`, ao lado do painel em
`painel.clinicaclimeq.com.br` (bloco `clinicaclimeq.com.br` em `/etc/caddy/Caddyfile`; não mexer no Caddyfile).
Nunca correr `instalar-servidor.sh` do outro repositório: reescreve o Caddyfile e tira o site do ar.

Os comandos são para o Git Bash, mas com o SSH do Windows: a chave está no agente dele, e o `ssh` do Git Bash responde
`Permission denied (publickey)`.

    SSH=/c/Windows/System32/OpenSSH/ssh.exe

Antes de publicar, guardar a versão que está no ar (para poder voltar atrás):

    $SSH climeq "cp -a /var/www/climeq-site /var/www/climeq-site.antes-$(date +%Y%m%d)"

Publicar o `dist/` (troca a pasta e mantém os CSS e JS da versão anterior; ver "Cache"):

    npm run build && npm test
    tar -cf - -C dist . | $SSH climeq "cd /var/www && rm -rf climeq-site.novo && mkdir climeq-site.novo && tar -xf - -C climeq-site.novo && cp -an climeq-site/assets/. climeq-site.novo/assets/ && chmod -R a+rX climeq-site.novo && mv climeq-site climeq-site.velho && mv climeq-site.novo climeq-site && rm -rf climeq-site.velho"

**Cache:** o Astro põe um código no nome de cada CSS/JS (`assets/main.XXXX.css`), por isso não é preciso trocar `?v=...`
à mão. Mas quem já visitou o site pode ter a página antiga guardada no navegador, e ela pede os CSS e JS antigos: se
forem apagados, a página aparece sem estilo. Por isso a publicação copia os `assets/` anteriores para a pasta nova.

## Histórico
- 29/11/2026: veio da pasta `site/` do repositório `Automacao_climeq`; primeiro redesenho em HTML estático.
  A cópia do site de antes ficou em `/var/www/climeq-site.antes-20261129`.
- 02/12/2026: refeito em Astro + React + shadcn/ui (mesmos textos, links e SEO; sem a marca d'água no fundo).
  Publicado no mesmo dia; a cópia do site anterior ficou em `/var/www/climeq-site.antes-20261202`.
- 22/12/2026: redesenho em várias páginas, com as fotos reais da clínica, uma página por especialidade, os 30 anos e o
  CRM da Dra. Claudia. A cópia do site anterior ficou em `/var/www/climeq-site.antes-20261222`.
  No mesmo dia entrou o recesso de 24/12 a 10/01 (`RECESSO` em `src/lib/climeq.ts`): aviso na recepção e tela cheia na
  página inicial (`TelaRecesso.astro`). Os dois aparecem e somem sozinhos; para outro recesso, basta mudar as datas.
