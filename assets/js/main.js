/* ==========================================================================
   Flávio Carvalho — Portfólio
   Interações: menu mobile, modais de projeto (dialog nativo), ano do rodapé
   ========================================================================== */
(function () {
  /* Marca que o JS está ativo (a revelação no scroll só esconde com JS) */
  document.documentElement.classList.add("js");

  /* --- Ano do rodapé --- */
  var ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();

  /* --- Animação de entrada no scroll (IntersectionObserver) --- */
  var reduzirMovimento = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (!reduzirMovimento && "IntersectionObserver" in window) {
    var alvos = [];

    /* Cabeçalhos de seção */
    document.querySelectorAll(".secao__cabecalho").forEach(function (el) {
      el.classList.add("revelar");
      alvos.push(el);
    });

    /* Cards de projeto — escalonamento em grade */
    document.querySelectorAll(".projeto").forEach(function (el, i) {
      el.classList.add("revelar");
      el.style.setProperty("--atraso", (i % 3) * 0.12 + "s");
      alvos.push(el);
    });

    /* Cards de serviço */
    document.querySelectorAll(".servico").forEach(function (el, i) {
      el.classList.add("revelar");
      el.style.setProperty("--atraso", i * 0.12 + "s");
      alvos.push(el);
    });

    /* Bloco sobre e contato */
    document
      .querySelectorAll(".sobre__texto, .sobre__imagem, .contato__conteudo")
      .forEach(function (el) {
        el.classList.add("revelar");
        alvos.push(el);
      });

    var observer = new IntersectionObserver(
      function (entradas) {
        entradas.forEach(function (entrada) {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("is-visivel");
            observer.unobserve(entrada.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" },
    );

    alvos.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* --- Parallax suave no hero (overlay/texto, não no iframe de fundo) --- */
  var heroOverlay = document.querySelector(".hero__overlay");
  if (heroOverlay && !reduzirMovimento) {
    var tick = false;
    var atualizarParallax = function () {
      var y = window.scrollY;
      if (y < window.innerHeight) {
        heroOverlay.style.transform = "translate3d(0, " + y * 0.15 + "px, 0)";
      }
      tick = false;
    };
    window.addEventListener(
      "scroll",
      function () {
        if (!tick) {
          window.requestAnimationFrame(atualizarParallax);
          tick = true;
        }
      },
      { passive: true },
    );
  }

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

  /* --- Carrossel Serviços: navegação manual com setas --- */
  var slide = document.querySelector(".servicos__slide");
  var track = document.querySelector(".servicos__track");
  var setaEsq = document.querySelector(".carrossel__seta--esq");
  var setaDir = document.querySelector(".carrossel__seta--dir");

  if (slide && track && setaEsq && setaDir) {
    function passo() {
      var card = track.querySelector(".servico__card");
      if (!card) return slide.clientWidth;
      var style = window.getComputedStyle(track);
      var gap = parseFloat(style.gap) || 0;
      return card.getBoundingClientRect().width + gap;
    }

    function atualizarSetas() {
      setaEsq.disabled = slide.scrollLeft <= 2;
      setaDir.disabled =
        slide.scrollLeft + slide.clientWidth >= slide.scrollWidth - 2;
    }

    setaEsq.addEventListener("click", function () {
      slide.scrollBy({ left: -passo(), behavior: "smooth" });
    });
    setaDir.addEventListener("click", function () {
      slide.scrollBy({ left: passo(), behavior: "smooth" });
    });

    slide.addEventListener("scroll", atualizarSetas, { passive: true });
    window.addEventListener("resize", atualizarSetas);
    atualizarSetas();
  }

  /* --- Modais: botão de tela cheia --- */
  document.querySelectorAll("dialog.modal-projeto").forEach(function (modal) {
    var btnTelaCheia = modal.querySelector(".modal__tela-cheia");
    var conteudo = modal.querySelector(".modal__conteudo");
    var fechar = modal.querySelector(".modal__fechar");

    if (btnTelaCheia) {
      btnTelaCheia.addEventListener("click", function (e) {
        e.stopPropagation();
        var estaEmTelaCheia = modal.hasAttribute("tela-cheia");
        if (estaEmTelaCheia) {
          modal.removeAttribute("tela-cheia");
          document.body.style.overflow = "hidden";
        } else {
          modal.setAttribute("tela-cheia", "");
          document.body.style.overflow = "hidden";
        }
      });
    }

    if (fechar) {
      fechar.addEventListener("click", function () {
        if (modal.hasAttribute("tela-cheia")) {
          modal.removeAttribute("tela-cheia");
        }
        document.body.style.overflow = "";
      });
    }

    modal.addEventListener("cancel", function () {
      modal.removeAttribute("tela-cheia");
      document.body.style.overflow = "";
    });
  });

  /* --- Modal: clique na imagem da galeria abre tela cheia com scroll --- */
  document.querySelectorAll(".modal__galeria img").forEach(function (img) {
    img.addEventListener("click", function () {
      var modal = img.closest("dialog.modal-projeto");
      if (!modal) return;
      modal.setAttribute("tela-cheia", "");
      document.body.style.overflow = "hidden";
      // Rola para a imagem clicada
      img.scrollIntoView({
        behavior: "smooth",
        block: "center",
        inline: "center",
      });
    });
  });

  /* --- Galeria de vídeos: clique na capa abre player em TELA CHEIA --- */
  var fullPlayer = document.getElementById("fullscreen-player");
  var fullFrame = fullPlayer
    ? fullPlayer.querySelector(".fullscreen-player__frame")
    : null;

  function abrirVideoFullscreen(url) {
    if (!fullPlayer || !fullFrame) return;
    fullFrame.innerHTML =
      '<iframe src="' +
      url +
      '" title="Vídeo" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowfullscreen></iframe>';
    if (!fullPlayer.open && typeof fullPlayer.showModal === "function") {
      fullPlayer.showModal();
    }
    var btn = fullPlayer.querySelector(".fullscreen-player__fechar");
    if (btn) btn.focus();
  }

  function fecharVideoFullscreen() {
    if (!fullPlayer || !fullFrame) return;
    fullFrame.innerHTML = "";
    if (fullPlayer.open && typeof fullPlayer.close === "function") {
      fullPlayer.close();
    }
  }

  document.querySelectorAll(".video-card").forEach(function (card) {
    card.addEventListener("click", function () {
      abrirVideoFullscreen(card.getAttribute("data-video"));
    });
  });

  if (fullPlayer) {
    var btnFecharFull = fullPlayer.querySelector(".fullscreen-player__fechar");
    if (btnFecharFull) {
      btnFecharFull.addEventListener("click", fecharVideoFullscreen);
    }
    fullPlayer.addEventListener("click", function (e) {
      if (e.target === fullPlayer) fecharVideoFullscreen();
    });
    fullPlayer.addEventListener("cancel", fecharVideoFullscreen);
  }

  /* Remove players inline antigos (se ainda existirem no HTML) */
  document.querySelectorAll(".videos-player").forEach(function (p) {
    p.hidden = true;
  });

  /* Tecla Esc: fecha player fullscreen, depois tela cheia do modal */
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (fullPlayer && fullPlayer.open) {
        fecharVideoFullscreen();
        return;
      }
      var modalAberto = document.querySelector("dialog.modal-projeto[open]");
      if (modalAberto && modalAberto.hasAttribute("tela-cheia")) {
        modalAberto.removeAttribute("tela-cheia");
      }
    }
  });
})();
