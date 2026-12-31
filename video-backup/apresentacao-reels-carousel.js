(function () {
  if (!document.body.classList.contains("format-reels")) return;

  var timers = [];

  function clearCarousels() {
    timers.forEach(clearInterval);
    timers = [];
  }

  function bindCarousel(carousel) {
    var slides = carousel.querySelectorAll(".photo-carousel__slide");
    if (slides.length < 2) return null;

    var idx = 0;
    var ms = parseInt(carousel.getAttribute("data-interval") || "2800", 10);

    function go(next) {
      slides[idx].classList.remove("is-current");
      idx = (next + slides.length) % slides.length;
      slides[idx].classList.add("is-current");
    }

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