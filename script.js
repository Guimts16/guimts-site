// Guimts — interações do site (sem dependências)
(function () {
  "use strict";

  // Ano atual no rodapé
  var ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();

  // Menu mobile
  var botao = document.getElementById("menuBotao");
  var menu = document.getElementById("menu");
  if (botao && menu) {
    botao.addEventListener("click", function () {
      var aberto = menu.classList.toggle("aberto");
      botao.setAttribute("aria-expanded", aberto ? "true" : "false");
    });
    // Fecha o menu ao clicar em um link
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menu.classList.remove("aberto");
        botao.setAttribute("aria-expanded", "false");
      });
    });
  }

  // FAQ (acordeão): abre um item por vez
  var perguntas = document.querySelectorAll(".faq-pergunta");
  perguntas.forEach(function (pergunta) {
    pergunta.addEventListener("click", function () {
      var item = pergunta.parentElement;
      var resposta = item.querySelector(".faq-resposta");
      var jaAberto = item.classList.contains("aberto");

      // Fecha todos
      document.querySelectorAll(".faq-item.aberto").forEach(function (outro) {
        outro.classList.remove("aberto");
        outro.querySelector(".faq-resposta").style.maxHeight = "0px";
        outro.querySelector(".faq-pergunta").setAttribute("aria-expanded", "false");
      });

      // Abre o clicado (se não era o que já estava aberto)
      if (!jaAberto) {
        item.classList.add("aberto");
        resposta.style.maxHeight = resposta.scrollHeight + "px";
        pergunta.setAttribute("aria-expanded", "true");
      }
    });
  });

  // Animação de entrada ao rolar a página
  var elementos = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observador = new IntersectionObserver(
      function (entradas) {
        entradas.forEach(function (entrada) {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("visivel");
            observador.unobserve(entrada.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    elementos.forEach(function (el) { observador.observe(el); });
  } else {
    // Navegador antigo: mostra tudo de uma vez
    elementos.forEach(function (el) { el.classList.add("visivel"); });
  }
})();
