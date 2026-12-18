/* Projetos — popup com as lâminas de cada projeto do Behance.
   Os cards no HTML são âncoras para o Behance (funcionam sem JS);
   com JS, o clique abre o popup com a galeria local de lâminas. */
(function () {
  var BASE = "assets/projetos/";

  /* Lâminas por projeto (mesma ordem da galeria do Behance) */
  var PROJECTS = {
    "consorti-design": {
      title: "Consorti Precatórios — Design Estratégico",
      behance:
        "https://www.behance.net/gallery/254476629/Consorti-Precatorios-Design-Estratgico",
      images: [
        "00-capa.webp",
        "01.webp",
        "02.webp",
        "03.webp",
        "04.webp",
        "05.webp",
        "06.webp",
        "07.webp",
      ],
    },
    "consorti-identidade": {
      title: "Consorti Precatórios — Identidade Visual",
      behance:
        "https://www.behance.net/gallery/254429305/Consorti-Precatorios-Identidade-Visual",
      images: [
        "01.webp",
        "02.webp",
        "03.webp",
        "04.webp",
        "05.webp",
        "06.webp",
        "07.png",
      ],
    },
    "rede-fitness": {
      title: "Rede Fitness — Posicionamento Estratégico",
      behance:
        "https://www.behance.net/gallery/251067147/Posicionamento-estratgico-rede-Fitness",
      images: [
        "01.webp",
        "02.webp",
        "03.webp",
        "04.webp",
        "05.webp",
        "06.webp",
        "07.webp",
        "08.webp",
        "09.webp",
        "10.webp",
        "11.webp",
        "12.webp",
        "13.webp",
      ],
    },
    "carrossel-clinica": {
      title: "Clínica Dr. Alexandre Melo — Carrossel",
      behance:
        "https://www.behance.net/gallery/208774451/Carrossel-Clinica-Dr-Alexandre-Melo",
      images: ["01.webp", "02.webp", "03.webp"],
    },
    "addlife-motion": {
      title: "AddLife — Motion Design e Multi-Platform",
      behance:
        "https://www.behance.net/gallery/209789147/AddLife-Motion-Design-Multi-Platform-Media-Strategy",
      images: [
        "01.webp",
        "02.webp",
        "03.webp",
        "04.webp",
        "05.webp",
        "06.webp",
        "07.webp",
        "08.webp",
        "09.webp",
        "10.webp",
        "11.webp",
        "12.webp",
        "13.webp",
        "14.webp",
        "15.webp",
      ],
    },
    "real-estate-video": {
      title: "Real Estate — Vídeo, Edição e Motion Graphics",
      behance:
        "https://www.behance.net/gallery/167415555/Real-Estate-Video-Marketing-Editing-Motion-Graphics",
      images: [
        "01.webp",
        "02.webp",
        "03.webp",
        "04.webp",
        "05.webp",
        "06.webp",
      ],
    },
    "portfolio-flavio": {
      title: "Portfólio Flávio Carvalho",
      behance:
        "https://www.behance.net/gallery/120600073/Portfolio-Flavio-Carvalho",
      images: [
        "00-capa.webp",
        "01.jpg",
        "02.jpg",
        "03.jpg",
        "04.jpg",
        "05.jpg",
        "06.jpg",
      ],
    },
  };

  var modal = document.getElementById("proj-modal");
  if (!modal) return;

  var gallery = document.getElementById("proj-gallery");
  var titleEl = document.getElementById("proj-modal-title");
  var countEl = modal.querySelector(".proj-modal__count");
  var behanceEl = modal.querySelector(".proj-modal__behance");
  var closeBtn = modal.querySelector(".proj-modal__close");
  var lastFocus = null;

  function esc(s) {
    return s
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/"/g, "&quot;");
  }

  function open(slug, trigger) {
    var p = PROJECTS[slug];
    if (!p) return;
    lastFocus = trigger || null;

    titleEl.textContent = p.title;
    countEl.textContent =
      p.images.length + (p.images.length === 1 ? " lâmina" : " lâminas");
    behanceEl.href = p.behance;

    var html = "";
    p.images.forEach(function (file, i) {
      html +=
        '<img src="' +
        BASE +
        slug +
        "/" +
        file +
        '" alt="Lâmina ' +
        (i + 1) +
        " de " +
        esc(p.title) +
        '" loading="' +
        (i < 2 ? "eager" : "lazy") +
        '">';
    });
    gallery.innerHTML = html;
    gallery.scrollLeft = 0;

    modal.hidden = false;
    document.documentElement.style.overflow = "hidden";
    closeBtn.focus();
  }

  function close() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.documentElement.style.overflow = "";
    gallery.innerHTML = "";
    if (lastFocus) lastFocus.focus();
  }

  /* Clique nos cards: abre o popup (sem JS, a âncora segue para o Behance) */
  document.querySelectorAll(".project[data-project]").forEach(function (card) {
    card.addEventListener("click", function (e) {
      if (!PROJECTS[card.getAttribute("data-project")]) return;
      e.preventDefault();
      open(card.getAttribute("data-project"), card);
    });
    /* Quem chega perto do card já recebe as duas primeiras lâminas:
       o popup abre sem esperar rede (regra preload-on-hover). */
    function preload() {
      var p = PROJECTS[card.getAttribute("data-project")];
      if (!p) return;
      p.images.slice(0, 2).forEach(function (file) {
        var img = new Image();
        img.src = BASE + card.getAttribute("data-project") + "/" + file;
      });
    }
    card.addEventListener("mouseenter", preload, { once: true });
    card.addEventListener("focus", preload, { once: true });
  });

  /* Fechar: botão, fundo e Esc */
  modal.querySelectorAll("[data-proj-close]").forEach(function (el) {
    el.addEventListener("click", close);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") close();
  });

  /* Foco preso no popup enquanto aberto */
  modal.addEventListener("keydown", function (e) {
    if (e.key !== "Tab") return;
    var focusables = modal.querySelectorAll("button, a[href]");
    if (!focusables.length) return;
    var first = focusables[0],
      last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  /* Arrastar a galeria com o mouse (mesmo padrão das páginas de case) */
  var down = false,
    startX = 0,
    startScroll = 0;
  gallery.addEventListener("pointerdown", function (e) {
    down = true;
    startX = e.clientX;
    startScroll = gallery.scrollLeft;
    gallery.setPointerCapture(e.pointerId);
  });
  gallery.addEventListener("pointermove", function (e) {
    if (!down) return;
    gallery.scrollLeft = startScroll - (e.clientX - startX);
  });
  ["pointerup", "pointercancel"].forEach(function (ev) {
    gallery.addEventListener(ev, function () {
      down = false;
    });
  });
})();
