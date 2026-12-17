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

  /* --- Parallax suave no vídeo do hero --- */
  var heroVideo = document.querySelector(".hero__video-wrap");
  if (heroVideo && !reduzirMovimento) {
    var tick = false;
    var atualizarParallax = function () {
      var y = window.scrollY;
      if (y < window.innerHeight) {
        heroVideo.style.transform = "translate3d(0, " + y * 0.22 + "px, 0)";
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

  /* --- Seção Compose, Craft, Explore and Ship: vídeo + capítulos --- */
  var secaoCCE = document.querySelector(".compose-craft-explore-and");
  if (secaoCCE) {
    var video = secaoCCE.querySelector(".launch-video");
    var botoes = secaoCCE.querySelectorAll(".chapters button");
    var chapters = [
      { start: 16.86, end: 24.25 },
      { start: 24.25, end: 32.1 },
      { start: 32.1, end: 44.06 },
      { start: 44.06, end: 50 },
    ];
    var activeIndex = 0;

    function setActive(i) {
      botoes.forEach(function (btn, idx) {
        btn.classList.toggle("active", idx === i);
        btn.setAttribute("aria-pressed", String(idx === i));
      });
      activeIndex = i;
    }

    function update() {
      if (!video) return;
      var t = video.currentTime;
      if (t >= 50) {
        video.currentTime = 16.86;
        setActive(0);
        return;
      }
      for (var i = 0; i < chapters.length; i++) {
        if (t < chapters[i].end) {
          setActive(i);
          break;
        }
      }
    }

    function seek(i) {
      if (!video) return;
      video.currentTime = chapters[i].start;
      setActive(i);
    }

    botoes.forEach(function (btn, i) {
      btn.addEventListener("click", function () {
        seek(i);
      });
    });

    if (video) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              video.play().catch(function () {});
            } else {
              video.pause();
            }
          });
        },
        { rootMargin: "100% 0px" },
      );
      observer.observe(video);
      video.addEventListener("timeupdate", update);
      setActive(0);
    }
  }

  /* --- Slide Serviços: loop infinito (clona itens no final) --- */
  var track = document.querySelector(".servicos__track");
  if (track) {
    var cards = track.querySelectorAll(".servico__card");
    cards.forEach(function (card) {
      var clone = card.cloneNode(true);
      clone.removeAttribute("id");
      track.appendChild(clone);
    });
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

  /* Tecla Esc sai da tela cheia e fecha modal */
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      var modalAberto = document.querySelector("dialog.modal-projeto[open]");
      if (modalAberto && modalAberto.hasAttribute("tela-cheia")) {
        modalAberto.removeAttribute("tela-cheia");
      }
    }
  });
})();
