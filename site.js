/* Site da Climeq: links de WhatsApp com mensagem pronta, menu, busca de especialidades e animações. */
(function () {
  "use strict";

  var WHATSAPP = "5521989864137";
  var MENSAGEM_GERAL = "Olá! Acessei o site da Climeq e gostaria de agendar um atendimento.";

  /** Link wa.me com a mensagem já escrita (codificada corretamente). */
  function linkWhatsApp(mensagem) {
    var texto = (mensagem || MENSAGEM_GERAL).trim();
    return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(texto);
  }

  /** Mensagem de uma especialidade. tipo "atendimento" para terapias, senão "consulta". */
  function mensagemEspecialidade(especialidade, tipo) {
    var assunto = tipo === "atendimento" ? "o atendimento de " : "uma consulta de ";
    return "Olá! Acessei o site da Climeq e gostaria de informações sobre " + assunto + especialidade +
      ". Poderiam me ajudar com os horários disponíveis?";
  }

  function mensagemExame(exame) {
    return "Olá! Acessei o site da Climeq e gostaria de informações sobre a realização de " + exame + " na Climeq.";
  }

  function ligarWhatsApp() {
    document.querySelectorAll("[data-wa-geral]").forEach(function (a) {
      a.href = linkWhatsApp(MENSAGEM_GERAL);
    });
    document.querySelectorAll("[data-wa-texto]").forEach(function (a) {
      a.href = linkWhatsApp(a.getAttribute("data-wa-texto"));
    });
    document.querySelectorAll("[data-wa-esp]").forEach(function (a) {
      var nome = a.getAttribute("data-wa-esp");
      a.href = linkWhatsApp(mensagemEspecialidade(nome, a.getAttribute("data-wa-tipo")));
      if (!a.hasAttribute("aria-label")) {
        a.setAttribute("aria-label", a.textContent.trim() + " de " + nome + " pelo WhatsApp");
      }
    });
    document.querySelectorAll("[data-wa-exame]").forEach(function (a) {
      a.href = linkWhatsApp(mensagemExame(a.getAttribute("data-wa-exame")));
    });
    document.querySelectorAll('a[href^="https://wa.me/"]').forEach(function (a) {
      a.target = "_blank";
      a.rel = "noopener";
    });
  }

  function ligarMenu() {
    var botao = document.querySelector(".menu-botao");
    var menu = document.getElementById("menu");
    if (!botao || !menu) return;

    function definir(aberto) {
      botao.setAttribute("aria-expanded", String(aberto));
      botao.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
      document.body.classList.toggle("menu-aberto", aberto);
    }
    botao.addEventListener("click", function () {
      definir(botao.getAttribute("aria-expanded") !== "true");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) definir(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.body.classList.contains("menu-aberto")) {
        definir(false);
        botao.focus();
      }
    });
    window.matchMedia("(min-width: 1100px)").addEventListener("change", function (m) {
      if (m.matches) definir(false);
    });
  }

  /** Tira acentos e põe em minúsculas, para "coração" achar "coracao". */
  function normalizar(texto) {
    return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
  }

  function ligarBusca() {
    var campo = document.getElementById("busca-esp");
    var lista = document.getElementById("esp-lista");
    var contagem = document.getElementById("esp-contagem");
    var vazio = document.getElementById("esp-vazio");
    var vazioZap = document.getElementById("esp-vazio-zap");
    var filtros = document.querySelectorAll(".filtro");
    if (!campo || !lista) return;

    var itens = Array.prototype.map.call(lista.querySelectorAll(".esp"), function (li) {
      return {
        li: li,
        cat: li.getAttribute("data-cat"),
        texto: normalizar(li.querySelector("h3").textContent + " " + li.querySelector("p").textContent + " " +
          (li.getAttribute("data-busca") || ""))
      };
    });
    var filtroAtual = "todas";

    function aplicar() {
      var termos = normalizar(campo.value).split(/\s+/).filter(Boolean);
      var visiveis = 0;
      itens.forEach(function (item) {
        var naCategoria = filtroAtual === "todas" || item.cat === filtroAtual;
        var naBusca = termos.every(function (t) { return item.texto.indexOf(t) !== -1; });
        var mostrar = naCategoria && naBusca;
        item.li.hidden = !mostrar;
        if (mostrar) visiveis++;
      });
      contagem.textContent = visiveis === 1 ? "1 especialidade" : visiveis + " especialidades";
      vazio.hidden = visiveis !== 0;
      if (visiveis === 0 && vazioZap) {
        var procura = campo.value.trim();
        vazioZap.href = linkWhatsApp(procura
          ? "Olá! Acessei o site da Climeq e gostaria de saber se vocês atendem " + procura + "."
          : MENSAGEM_GERAL);
      }
    }

    campo.addEventListener("input", aplicar);
    filtros.forEach(function (botao) {
      botao.addEventListener("click", function () {
        filtroAtual = botao.getAttribute("data-filtro");
        filtros.forEach(function (b) { b.setAttribute("aria-pressed", String(b === botao)); });
        aplicar();
      });
    });
    aplicar();
  }

  /** Borda no topo depois de rolar, botão flutuante depois do hero e entrada suave das secções. */
  function ligarObservadores() {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".revelar").forEach(function (el) { el.classList.add("visivel"); });
      return;
    }
    var sentinela = document.getElementById("topo-sentinela");
    if (sentinela) {
      new IntersectionObserver(function (entradas) {
        document.body.classList.toggle("rolou", !entradas[0].isIntersecting);
      }).observe(sentinela);
    }

    var hero = document.querySelector(".hero");
    var flutuante = document.getElementById("zap-flutuante");
    if (hero && flutuante) {
      new IntersectionObserver(function (entradas) {
        flutuante.classList.toggle("mostrar", !entradas[0].isIntersecting);
      }, { rootMargin: "-120px 0px 0px 0px" }).observe(hero);
    }

    var revelador = new IntersectionObserver(function (entradas, obs) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("visivel");
          obs.unobserve(e.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    document.querySelectorAll(".revelar").forEach(function (el) { revelador.observe(el); });
  }

  var MENOS_MOVIMENTO = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /** Fotos do hero a rodar a cada 5 s; pausa com o rato por cima, com o foco ou com o separador escondido. */
  function ligarGaleria() {
    var galeria = document.querySelector(".hero-galeria");
    if (!galeria) return;
    var itens = galeria.querySelectorAll(".galeria-item");
    var pontos = galeria.querySelectorAll(".galeria-pontos button");
    var legenda = galeria.querySelector(".galeria-legenda");
    var atual = 0;
    var relogio = null;
    var INTERVALO_MS = 5000;

    function mostrar(i) {
      atual = (i + itens.length) % itens.length;
      itens.forEach(function (el, n) { el.classList.toggle("ativa", n === atual); });
      pontos.forEach(function (b, n) { b.setAttribute("aria-pressed", String(n === atual)); });
      legenda.textContent = itens[atual].getAttribute("data-legenda");
    }
    function parar() { clearInterval(relogio); relogio = null; }
    function andar() {
      if (MENOS_MOVIMENTO || relogio) return;
      relogio = setInterval(function () { mostrar(atual + 1); }, INTERVALO_MS);
    }
    pontos.forEach(function (b, n) {
      b.addEventListener("click", function () { parar(); mostrar(n); andar(); });
    });
    galeria.addEventListener("mouseenter", parar);
    galeria.addEventListener("mouseleave", andar);
    galeria.addEventListener("focusin", parar);
    galeria.addEventListener("focusout", andar);
    document.addEventListener("visibilitychange", function () { document.hidden ? parar() : andar(); });
    andar();
  }

  /** Atalhos do hero: preenchem a busca de especialidades e levam até lá. */
  function ligarAtalhos() {
    var campo = document.getElementById("busca-esp");
    var todas = document.querySelector('.filtro[data-filtro="todas"]');
    document.querySelectorAll("[data-atalho]").forEach(function (a) {
      a.addEventListener("click", function () {
        if (!campo) return;
        if (todas) todas.click();
        campo.value = a.getAttribute("data-atalho");
        campo.dispatchEvent(new Event("input"));
      });
    });
  }

  /** Recepção aberta ou fechada agora, pela hora de Teresópolis (seg a sex, 8h às 21h). */
  function estadoRecepcao(agora) {
    var partes = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Sao_Paulo", weekday: "short", hour: "numeric", minute: "numeric", hour12: false
    }).formatToParts(agora);
    var valor = function (tipo) { return (partes.find(function (p) { return p.type === tipo; }) || {}).value; };
    var dia = valor("weekday");
    var minutos = (parseInt(valor("hour"), 10) % 24) * 60 + parseInt(valor("minute"), 10);
    var util = ["Mon", "Tue", "Wed", "Thu", "Fri"].indexOf(dia) !== -1;
    var ABRE = 8 * 60, FECHA = 21 * 60;
    if (util && minutos >= ABRE && minutos < FECHA) return { aberta: true, texto: "Recepção aberta agora, até às 21h" };
    var abreHoje = util && minutos < ABRE;
    var amanhaUtil = ["Mon", "Tue", "Wed", "Thu"].indexOf(dia) !== -1;
    var quando = abreHoje ? "hoje às 8h" : amanhaUtil ? "amanhã às 8h" : "segunda às 8h";
    return { aberta: false, texto: "Recepção fechada agora. Abre " + quando + "." };
  }

  function ligarEstado() {
    var alvos = document.querySelectorAll("[data-estado-recepcao]");
    if (!alvos.length || !window.Intl) return;
    function atualizar() {
      var e = estadoRecepcao(new Date());
      alvos.forEach(function (el) {
        el.textContent = el.classList.contains("estado-mini") ? (e.aberta ? "Aberta agora" : "Fechada agora") : e.texto;
        el.classList.toggle("aberta", e.aberta);
        el.hidden = false;
      });
    }
    atualizar();
    setInterval(atualizar, 60000);
  }

  /** Números que contam até ao valor quando aparecem no ecrã. */
  function ligarContadores() {
    var numeros = document.querySelectorAll("[data-contar]");
    if (MENOS_MOVIMENTO || !numeros.length || !("IntersectionObserver" in window)) return;
    var DURACAO_MS = 1400;
    function contar(el) {
      var alvo = parseFloat(el.getAttribute("data-contar"));
      var casas = parseInt(el.getAttribute("data-casas") || "0", 10);
      var inicio = null;
      function passo(t) {
        if (inicio === null) inicio = t;
        var p = Math.min((t - inicio) / DURACAO_MS, 1);
        var suave = 1 - Math.pow(1 - p, 3);
        el.textContent = (alvo * suave).toFixed(casas).replace(".", ",");
        if (p < 1) requestAnimationFrame(passo);
      }
      requestAnimationFrame(passo);
    }
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) { obs.unobserve(e.target); contar(e.target); }
      });
    }, { threshold: 0.6 });
    numeros.forEach(function (el) { obs.observe(el); });
  }

  document.documentElement.classList.add("js");
  ligarWhatsApp();
  ligarMenu();
  ligarBusca();
  ligarObservadores();
  ligarGaleria();
  ligarAtalhos();
  ligarEstado();
  ligarContadores();

  window.Climeq = { linkWhatsApp: linkWhatsApp, mensagemEspecialidade: mensagemEspecialidade, mensagemExame: mensagemExame };
})();
