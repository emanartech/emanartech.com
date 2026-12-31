(function () {
  if (!document.body.classList.contains("format-reels")) return;

  var timers = [];

  function clearCarousels() {
    timers.forEach(clearInterval);
    timers = [];
  }

  function setCaption(carousel, slideEl) {
    var cap = carousel.querySelector(".photo-carousel__caption");
    if (!cap || !slideEl) return;
    var text = slideEl.getAttribute("data-caption") || "";
    if (cap.textContent === text) return;
    cap.classList.remove("is-visible");
    setTimeout(function () {
      cap.textContent = text;
      cap.classList.add("is-visible");
    }, 180);
  }

  function bindCarousel(carousel) {
    var slides = carousel.querySelectorAll(".photo-carousel__slide");
    if (slides.length < 2) return null;

    var idx = 0;
    var ms = parseInt(carousel.getAttribute("data-interval") || "2800", 10);
    var cap = carousel.querySelector(".photo-carousel__caption");
    if (cap) cap.classList.add("is-visible");

    function go(next) {
      slides[idx].classList.remove("is-current");
      idx = (next + slides.length) % slides.length;
      slides[idx].classList.add("is-current");
      setCaption(carousel, slides[idx]);
    }

    slides[0].classList.add("is-current");
    setCaption(carousel, slides[0]);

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