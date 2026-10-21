/* Interações da home: tira em loop, preview flutuante do índice e ano do rodapé */
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* --- Tira horizontal em loop (duplica o conteúdo para costura invisível) --- */
  var strip = document.getElementById("strip");
  var track = document.getElementById("strip-track");
  if (strip && track && !reduce) {
    var clone = track.cloneNode(true);
    clone.removeAttribute("id");
    clone.setAttribute("aria-hidden", "true");
    while (clone.firstChild) track.appendChild(clone.firstChild);
    strip.classList.add("is-loop");
  }

  /* --- Preview flutuante nas linhas de trabalhos (só mouse) --- */
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
             window.matchMedia("(min-width: 901px)").matches;
  var peek = document.getElementById("peek");

  if (peek && fine) {
    var img = peek.querySelector("img");
    var rows = document.querySelectorAll(".work__link[data-cover]");
    var mx = 0, my = 0, raf = null;

    function place() {
      raf = null;
      var w = peek.offsetWidth, h = peek.offsetHeight;
      var x = Math.min(Math.max(mx + 24, 8), window.innerWidth - w - 8);
      var y = Math.min(Math.max(my - h / 2, 8), window.innerHeight - h - 8);
      peek.style.transform = "translate(" + x + "px," + y + "px)";
    }

    rows.forEach(function (row) {
      row.addEventListener("mouseenter", function (e) {
        img.src = row.getAttribute("data-cover");
        mx = e.clientX; my = e.clientY;
        peek.classList.add("is-on");
        place();
      });
      row.addEventListener("mousemove", function (e) {
        mx = e.clientX; my = e.clientY;
        if (!raf) raf = requestAnimationFrame(place);
      });
      row.addEventListener("mouseleave", function () {
        peek.classList.remove("is-on");
      });
      row.addEventListener("focus", function () {
        img.src = row.getAttribute("data-cover");
      });
    });
  }

  /* --- Ano do rodapé --- */
  var ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();
})();
