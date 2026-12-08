/* Página de caso — renderiza a partir de cases.js + ?slug= */
(function () {
  var cases = window.CASES || [];
  var params = new URLSearchParams(location.search);
  var slug = params.get("slug");
  var i = cases.findIndex(function (c) {
    return c.slug === slug;
  });
  var c = cases[i];
  var next = i >= 0 ? cases[(i + 1) % cases.length] : null;
  var root = document.getElementById("conteudo");

  if (!c) {
    /* Slug ausente/inválido: estado de não encontrado, sem fallback pro primeiro case */
    root.innerHTML =
      '<article class="wrap">' +
      '<p class="case__crumb"><a href="index.html#trabalhos">Trabalhos</a></p>' +
      '<h1 class="case__title">Case não encontrado</h1>' +
      '<p class="case__intro">O case solicitado não existe ou ainda não foi publicado.</p>' +
      '<div class="case__body"><p>Volte para a página inicial ou escolha um case na listagem de trabalhos.</p></div>' +
      "</article>";
    document.title = "Case não encontrado — Flávio Carvalho";
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", "Case não encontrado.");
    return;
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m];
    });
  }

  var html = "";
  html += '<article class="wrap">';
  html +=
    '<p class="case__crumb"><a href="index.html#trabalhos">Trabalhos</a></p>';
  html += '<h1 class="case__title">' + esc(c.title) + "</h1>";

  html += '<dl class="case__facts">';
  html += "<div><dt>Cliente</dt><dd>" + esc(c.client) + "</dd></div>";
  html += "<div><dt>Papel</dt><dd>" + esc(c.role) + "</dd></div>";
  html += "<div><dt>Período</dt><dd>" + esc(c.period) + "</dd></div>";
  html += "<div><dt>Entrega</dt><dd>" + esc(c.category) + "</dd></div>";
  html += "</dl>";

  html += '<p class="case__intro">' + esc(c.intro) + "</p>";
  html +=
    '<div class="case__body">' +
    c.body
      .map(function (p) {
        return "<p>" + esc(p) + "</p>";
      })
      .join("") +
    "</div>";

  html += '<section class="case__deliverables"><h2>O que foi entregue</h2><ul>';
  c.deliverables.forEach(function (d) {
    html += "<li>" + esc(d) + "</li>";
  });
  html += "</ul></section>";
  html += "</article>";

  /* Galeria horizontal — proporção natural de cada peça */
  var total = c.images.length + (c.videos ? c.videos.length : 0);
  html +=
    '<p class="gallery__hint" style="margin-top:clamp(28px,5vh,52px)">Role para ver todas as ' +
    total +
    " peças</p>";
  html +=
    '<div class="gallery" tabindex="0" aria-label="Galeria de peças do projeto">';
  var n = 0;
  c.images.forEach(function (src) {
    n++;
    html +=
      '<img src="' +
      src +
      '" alt="' +
      esc(c.title) +
      ", peça " +
      n +
      '" loading="lazy" decoding="async">';
  });
  (c.videos || []).forEach(function (src) {
    n++;
    html +=
      '<video src="' +
      src +
      '" controls muted playsinline preload="metadata"></video>';
  });
  html += "</div>";

  html += '<div class="wrap" style="padding-inline:0">';
  html +=
    '<a class="case__next" href="case.html?slug=' +
    next.slug +
    '">' +
    "<span>Próximo projeto</span><strong>" +
    esc(next.title) +
    "</strong></a>";
  html += "</div>";

  root.innerHTML = html;
  document.title = c.title + " — Flávio Carvalho";
  var meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", c.blurb);

  /* Arrastar a galeria com o mouse */
  var gal = root.querySelector(".gallery");
  var down = false,
    startX = 0,
    startScroll = 0;
  gal.addEventListener("pointerdown", function (e) {
    if (e.target.tagName === "VIDEO") return;
    down = true;
    startX = e.clientX;
    startScroll = gal.scrollLeft;
    gal.setPointerCapture(e.pointerId);
  });
  gal.addEventListener("pointermove", function (e) {
    if (!down) return;
    gal.scrollLeft = startScroll - (e.clientX - startX);
  });
  ["pointerup", "pointercancel"].forEach(function (ev) {
    gal.addEventListener(ev, function () {
      down = false;
    });
  });

  var ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();
})();
