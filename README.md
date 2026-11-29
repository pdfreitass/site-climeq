# Site da Climeq

Site institucional da Climeq (Teresópolis), publicado em https://clinicaclimeq.com.br.

Site estático: `index.html`, `privacidade.html`, `estilo.css`, imagens e a fonte Inter (`LICENSE-Inter.txt`).

## Origem
Veio da pasta `site/` do repositório `Automacao_climeq` (29/11/2026), para ser refeito aqui.

## Publicação
O servidor (Hostinger, `ssh climeq`) serve o site pelo Caddy, ao lado do painel em
`painel.clinicaclimeq.com.br`. Nunca correr `instalar-servidor.sh` do outro repositório:
reescreve o Caddyfile e tira o site do ar.

## Estrutura (redesign de 29/11/2026)
- `index.html`: página única com as secções (início, A Climeq, especialidades, exames, convênio, diferenciais, avaliações, contato).
- `estilo.css`: todo o visual. Cores da marca em `:root`.
- `site.js`: links de WhatsApp com mensagem pronta (`linkWhatsApp`, `mensagemEspecialidade`, `mensagemExame`), menu do celular, busca e filtros das especialidades, animações.
  Cada botão marca o assunto com `data-wa-esp`, `data-wa-exame` ou `data-wa-texto`; sem JavaScript, o botão abre o WhatsApp sem mensagem.
- `icones.svg`: ícones Lucide (licença ISC) e o logo do WhatsApp (Simple Icons, CC0).
- `img/`: fotos da clínica (webp) e o logo oficial da SulAmérica (`sulamerica.svg`, do Relato Integrado 2025 via Wikimedia Commons).

Para ver no PC: `python -m http.server 5610 --directory C:\Users\pedro\site-climeq` e abrir http://localhost:5610.

## Publicar (o site novo está no ar desde 29/11/2026)
O Caddy serve `/var/www/climeq-site` (bloco `clinicaclimeq.com.br` em `/etc/caddy/Caddyfile`; não mexer no Caddyfile).
A cópia do site anterior ficou em `/var/www/climeq-site.antes-20261129`.

    tar -cf - --exclude=.git --exclude=README.md --exclude=.gitignore . | ssh climeq "mkdir -p /tmp/site-novo && tar -xf - -C /tmp/site-novo && cp -a /tmp/site-novo/. /var/www/climeq-site/ && chmod -R a+rX /var/www/climeq-site && rm -rf /tmp/site-novo"

**Cache:** o servidor não manda `Cache-Control`, por isso o navegador guarda o CSS/JS antigo. A cada publicação com
mudanças em `estilo.css`, `site.js` ou `icones.svg`, trocar a versão `?v=...` nos dois HTML (está em todos os links).
