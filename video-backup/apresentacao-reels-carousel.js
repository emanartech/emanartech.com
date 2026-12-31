(function () {
  if (!document.body.classList.contains("format-reels")) return;

  var timers = [];

  function clearCarousels() {
    timers.forEach(clearInterval);
    timers = [];
  }

  function setCaption(carousel, slideEl, instant) {
    var cap = carousel.querySelector(".photo-carousel__caption");
    if (!cap || !slideEl) return;
    var text = slideEl.getAttribute("data-caption") || "";
    if (cap.textContent === text && cap.classList.contains("is-visible")) return;
    if (instant) {
      cap.textContent = text;
      cap.classList.add("is-visible");
      return;
    }
    cap.classList.remove("is-visible");
    setTimeout(function () {
      cap.textContent = text;
      cap.classList.add("is-visible");
    }, 180);
  }

  function bindCarousel(carousel) {
    if (carousel.classList.contains("photo-carousel--static")) return null;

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

    slides.forEach(function (s, i) {
      s.classList.toggle("is-current", i === 0);
    });
    setCaption(carousel, slides[0], true);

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