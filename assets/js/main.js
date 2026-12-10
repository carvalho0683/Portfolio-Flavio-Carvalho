/* ==========================================================================
   Flávio Carvalho — Portfólio
   Interações: menu mobile, modais de projeto (dialog nativo), ano do rodapé
   ========================================================================== */
(function () {
  /* --- Ano do rodapé --- */
  var ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();

  /* --- Menu mobile --- */
  var menuBtn = document.querySelector(".menu-btn");
  var siteNav = document.querySelector(".site-nav");
  var navLinks = document.querySelectorAll(".site-nav a");

  if (menuBtn && siteNav) {
    menuBtn.addEventListener("click", function () {
      var isOpen = siteNav.classList.contains("is-open");
      siteNav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(!isOpen));
      menuBtn.textContent = isOpen ? "☰" : "✕";
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        siteNav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.textContent = "☰";
      });
    });
  }

  /* --- Modais de projeto: abrir via âncora (#modal-...) --- */
  function abrirModal(id) {
    var modal = document.getElementById(id);
    if (modal && typeof modal.showModal === "function") {
      modal.showModal();
      document.body.style.overflow = "hidden";
    }
  }

  function fecharModal(modal) {
    if (modal && typeof modal.close === "function") {
      modal.close();
      document.body.style.overflow = "";
    }
  }

  /* Se a página carregou com hash de modal, abrir automaticamente */
  if (window.location.hash) {
    var hashId = window.location.hash.replace("#", "");
    if (document.getElementById(hashId)) {
      setTimeout(function () {
        abrirModal(hashId);
      }, 300);
    }
  }

  /* Links internos para modais */
  document.querySelectorAll('a[href^="#modal-"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      var alvo = link.getAttribute("href").replace("#", "");
      abrirModal(alvo);
      history.pushState(null, "", "#" + alvo);
    });
  });

  /* Fechar modais: botão ✕, clique no backdrop, tecla Esc */
  document.querySelectorAll("dialog.modal-projeto").forEach(function (modal) {
    var fechar = modal.querySelector(".modal__fechar");
    if (fechar) {
      fechar.addEventListener("click", function () {
        fecharModal(modal);
        history.pushState(null, "", window.location.pathname);
      });
    }
    modal.addEventListener("click", function (e) {
      if (e.target === modal) {
        fecharModal(modal);
        history.pushState(null, "", window.location.pathname);
      }
    });
    modal.addEventListener("cancel", function () {
      document.body.style.overflow = "";
      history.pushState(null, "", window.location.pathname);
    });
  });
})();
