/* Página de vídeos — renderiza VIDEO_SECTORS e toca no lugar (facade) */
(function () {
  var sectors = window.VIDEO_SECTORS || [];
  var root = document.getElementById("conteudo");

  function esc(s) {
    return String(s).replace(/[&<>\"]/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m];
    });
  }

  function watchUrl(it) {
    return it.provider === "youtube"
      ? "https://www.youtube.com/watch?v=" + it.id
      : "https://vimeo.com/" + it.id;
  }

  function card(it) {
    var h = "";
    h += '<figure class="vitem" style="--r:' + it.r + '">';
    h += '<div class="vitem__media">';
    h += '<a class="vfacade" data-provider="' + it.provider + '" data-id="' + it.id + '"' +
         ' href="' + watchUrl(it) + '" target="_blank" rel="noopener"' +
         ' aria-label="Assistir: ' + esc(it.title) + '">';
    h += '<img src="' + it.thumb + '" alt="" loading="lazy" decoding="async">';
    h += '<span class="play" aria-hidden="true">Assistir</span>';
    h += "</a></div>";
    h += '<figcaption class="vitem__body">';
    h += '<span class="vitem__t">' + esc(it.title) + "</span>";
    if (it.meta) h += '<span class="vitem__m">' + esc(it.meta) + "</span>";
    if (it.caption) h += '<span class="vitem__c">' + esc(it.caption) + "</span>";
    h += "</figcaption></figure>";
    return h;
  }

  var html = "";
  html += '<div class="wrap">';
  html += '<h1 class="case__title">Vídeos</h1>';
  html += '<p class="vintro">Motion, campanhas e conteúdo social produzidos nos últimos anos, reunidos do ' +
          'Vimeo e do YouTube. Clique em qualquer peça para assistir em destaque.</p>';
  html += "</div>";

  sectors.forEach(function (s) {
    html += '<section class="vsec wrap"><h2>' + esc(s.title) + "</h2>";
    html += '<p class="vsec__note">' + esc(s.note) + "</p>";
    if (s.layout === "grid") {
      html += '<div class="vgrid">';
      s.items.forEach(function (it) { html += card(it); });
      html += "</div>";
    } else {
      html += '<div class="vrow" tabindex="0" aria-label="' + esc(s.title) + ', role para o lado">';
      s.items.forEach(function (it) { html += card(it); });
      html += "</div>";
    }
    html += "</section>";
  });

  root.innerHTML = html;

  /* Lightbox de vídeo — mesmo desenho do popup de lâminas da home */
  var modal = document.createElement("div");
  modal.className = "vmodal";
  modal.id = "vmodal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-labelledby", "vmodal-title");
  modal.hidden = true;
  modal.innerHTML =
    '<button class="vmodal__backdrop" type="button" data-vclose aria-label="Fechar vídeo"></button>' +
    '<div class="vmodal__panel">' +
    '<header class="vmodal__head">' +
    '<span class="vmodal__title" id="vmodal-title"></span>' +
    '<button class="vmodal__close" type="button" data-vclose aria-label="Fechar">✕</button>' +
    "</header>" +
    '<div class="vmodal__stage"></div>' +
    "</div>";
  document.body.appendChild(modal);

  var stage = modal.querySelector(".vmodal__stage");
  var vtitle = modal.querySelector("#vmodal-title");
  var closeBtn = modal.querySelector(".vmodal__close");
  var lastFocus = null;

  function openVideo(it, trigger) {
    lastFocus = trigger || null;
    var src = it.provider === "youtube"
      ? "https://www.youtube-nocookie.com/embed/" + it.id + "?autoplay=1&rel=0"
      : "https://player.vimeo.com/video/" + it.id + "?autoplay=1";
    var f = document.createElement("iframe");
    f.src = src;
    f.title = it.title;
    f.allow = "autoplay; fullscreen; picture-in-picture";
    f.allowFullscreen = true;
    stage.style.setProperty("--r", it.r || 1.7778);
    stage.innerHTML = "";
    stage.appendChild(f);
    vtitle.textContent = it.title;
    modal.hidden = false;
    document.documentElement.style.overflow = "hidden";
    /* Foco no ✕, nunca no iframe: o player (origem cruzada) engoliria o Esc */
    closeBtn.focus();
  }

  function closeVideo() {
    if (modal.hidden) return;
    modal.hidden = true;
    stage.innerHTML = ""; /* remove o iframe — para o áudio na hora */
    document.documentElement.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }

  /* Clique nos cards: abre o lightbox (sem JS, a âncora segue para o vídeo) */
  root.addEventListener("click", function (e) {
    var a = e.target.closest(".vfacade");
    if (!a) return;
    e.preventDefault();
    var fig = a.closest(".vitem");
    openVideo({
      provider: a.getAttribute("data-provider"),
      id: a.getAttribute("data-id"),
      title: fig.querySelector(".vitem__t").textContent,
      r: fig.style.getPropertyValue("--r")
    }, a);
  });

  /* Fechar: botão, fundo e Esc */
  modal.querySelectorAll("[data-vclose]").forEach(function (el) {
    el.addEventListener("click", closeVideo);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeVideo();
  });

  /* Foco preso no lightbox enquanto aberto */
  modal.addEventListener("keydown", function (e) {
    if (e.key !== "Tab") return;
    var focusables = modal.querySelectorAll("button, a[href], iframe");
    if (!focusables.length) return;
    var first = focusables[0], last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* Arrastar as fileiras com o mouse */
  root.querySelectorAll(".vrow").forEach(function (row) {
    var down = false, startX = 0, startScroll = 0;
    row.addEventListener("pointerdown", function (e) {
      if (e.target.closest(".vfacade")) return;
      down = true; startX = e.clientX; startScroll = row.scrollLeft;
      row.setPointerCapture(e.pointerId);
    });
    row.addEventListener("pointermove", function (e) {
      if (!down) return;
      row.scrollLeft = startScroll - (e.clientX - startX);
    });
    ["pointerup", "pointercancel"].forEach(function (ev) {
      row.addEventListener(ev, function () { down = false; });
    });
  });

  var ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();
})();
