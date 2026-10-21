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
          'Vimeo e do YouTube. Clique em qualquer peça para assistir aqui mesmo.</p>';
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

  /* Facade: troca a miniatura pelo player no lugar */
  root.addEventListener("click", function (e) {
    var a = e.target.closest(".vfacade");
    if (!a) return;
    e.preventDefault();
    var media = a.closest(".vitem__media");
    var provider = a.getAttribute("data-provider");
    var id = a.getAttribute("data-id");
    var src = provider === "youtube"
      ? "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0"
      : "https://player.vimeo.com/video/" + id + "?autoplay=1";
    var f = document.createElement("iframe");
    f.src = src;
    f.title = a.getAttribute("aria-label").replace("Assistir: ", "");
    f.allow = "autoplay; fullscreen; picture-in-picture";
    f.allowFullscreen = true;
    media.innerHTML = "";
    media.appendChild(f);
    f.focus();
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
