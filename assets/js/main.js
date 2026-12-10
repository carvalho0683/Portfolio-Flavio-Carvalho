/* ==========================================================================
   Flávio Carvalho — Portfólio (reestruturação base Davies)
   Interações: menu mobile, modais de projeto, loop da galeria, ano do rodapé
   ========================================================================== */
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* --- Ano do rodapé --- */
  var ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();

  /* --- Menu mobile: abrir/fechar --- */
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

    /* Fecha o menu ao clicar num link */
    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        siteNav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.textContent = "☰";
      });
    });
  }

  /* --- Modais de projeto: abrir via âncora (#projeto-...) --- */
  function openModal(modalId) {
    var modal = document.getElementById(modalId);
    if (modal && typeof modal.showModal === "function") {
      modal.showModal();
      document.body.style.overflow = "hidden";
    }
  }

  function closeModal(modal) {
    if (modal && typeof modal.close === "function") {
      modal.close();
      document.body.style.overflow = "";
    }
  }

  /* Detecta se a URL já veio com um hash de projeto (ex: recarregar após abrir) */
  if (window.location.hash) {
    var hashId = window.location.hash.replace("#", "");
    if (document.getElementById(hashId)) {
      /* Pequeno atraso para o DOM estar pronto */
      setTimeout(function () {
        openModal(hashId);
      }, 300);
    }
  }

  /* Links internos que apontam para modais */
  document.querySelectorAll('a[href^="#projeto-"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      var target = link.getAttribute("href").replace("#", "");
      openModal(target);
      /* Atualiza o hash sem recarregar */
      history.pushState(null, "", "#" + target);
    });
  });

  /* Fechar modais ao clicar no botão ✕ ou no backdrop */
  document.querySelectorAll("dialog.projeto-modal").forEach(function (modal) {
    var fechar = modal.querySelector(".projeto-modal__fechar");
    if (fechar) {
      fechar.addEventListener("click", function () {
        closeModal(modal);
        history.pushState(null, "", window.location.pathname);
      });
    }
    /* Fecha clicando no backdrop (fora do conteúdo) */
    modal.addEventListener("click", function (e) {
      if (e.target === modal) {
        closeModal(modal);
        history.pushState(null, "", window.location.pathname);
      }
    });
    /* Fecha com Esc (padrão do <dialog>, mas garantimos o foco de volta) */
    modal.addEventListener("cancel", function () {
      document.body.style.overflow = "";
      history.pushState(null, "", window.location.pathname);
    });
  });

  /* --- Loop da galeria de projetos (strip-2) ---
     Duplica o conteúdo para costura invisível quando não houver reduced-motion --- */
  var strip2 = document.getElementById("strip-2");
  var track2 = document.getElementById("strip-track-2");
  if (strip2 && track2 && !reduce) {
    var clone = track2.cloneNode(true);
    clone.removeAttribute("id");
    clone.setAttribute("aria-hidden", "true");
    while (clone.firstChild) track2.appendChild(clone.firstChild);
    strip2.classList.add("is-loop");
  }
})();
