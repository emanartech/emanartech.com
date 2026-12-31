(function () {
  if (!document.body.classList.contains("format-reels")) return;

  var timers = [];

  function clearCarousels() {
    timers.forEach(clearInterval);
    timers = [];
  }

  function buildDots(carousel, count) {
    var dots = carousel.querySelector(".photo-carousel__dots");
    if (!dots) return [];
    dots.innerHTML = "";
    var buttons = [];
    for (var i = 0; i < count; i++) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "photo-carousel__dot" + (i === 0 ? " is-on" : "");
      b.setAttribute("aria-label", "Foto " + (i + 1));
      dots.appendChild(b);
      buttons.push(b);
    }
    return buttons;
  }

  function bindCarousel(carousel) {
    var slides = carousel.querySelectorAll(".photo-carousel__slide");
    if (slides.length < 2) return null;

    var idx = 0;
    var dots = buildDots(carousel, slides.length);
    var ms = parseInt(carousel.getAttribute("data-interval") || "2800", 10);

    function go(next) {
      slides[idx].classList.remove("is-current");
      if (dots[idx]) dots[idx].classList.remove("is-on");
      idx = (next + slides.length) % slides.length;
      slides[idx].classList.add("is-current");
      if (dots[idx]) dots[idx].classList.add("is-on");
    }

    dots.forEach(function (dot, i) {
      dot.addEventListener("click", function () {
        go(i);
      });
    });

    slides[0].classList.add("is-current");
    return setInterval(function () {
      go(idx + 1);
    }, ms);
  }

  function startForScene(sceneEl) {
    clearCarousels();
    if (!sceneEl) return;
    sceneEl.querySelectorAll("[data-carousel]").forEach(function (el) {
      var id = bindCarousel(el);
      if (id) timers.push(id);
    });
  }

  window.ReelsCarousel = { startForScene: startForScene, clear: clearCarousels };

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) clearCarousels();
  });
})();