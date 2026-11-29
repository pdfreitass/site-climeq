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

  document.documentElement.classList.add("js");
  ligarWhatsApp();
  ligarMenu();
  ligarBusca();
  ligarObservadores();

  window.Climeq = { linkWhatsApp: linkWhatsApp, mensagemEspecialidade: mensagemEspecialidade, mensagemExame: mensagemExame };
})();
