(function () {
  if (!document.body.classList.contains("format-reels")) return;

  var timers = [];

  function clearCarousels() {
    timers.forEach(function (id) {
      clearTimeout(id);
    });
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
    timers.push(
      setTimeout(function () {
        cap.textContent = text;
        cap.classList.add("is-visible");
      }, 160)
    );
  }

  function bindCarousel(carousel, sceneDuration) {
    var slides = carousel.querySelectorAll(".photo-carousel__slide");
    if (slides.length < 2) return;

    var idx = 0;
    var fallback = parseInt(carousel.getAttribute("data-interval") || "2800", 10);
    var ms = sceneDuration
      ? Math.max(2200, Math.floor(sceneDuration / slides.length))
      : fallback;
    var startedAt = Date.now();

    function show(next) {
      slides[idx].classList.remove("is-current");
      idx = next;
      slides[idx].classList.add("is-current");
      setCaption(carousel, slides[idx]);
    }

    function scheduleNext() {
      if (idx >= slides.length - 1) return;
      var due = startedAt + (idx + 1) * ms;
      var wait = Math.max(0, due - Date.now());
      timers.push(
        setTimeout(function () {
          show(idx + 1);
          scheduleNext();
        }, wait)
      );
    }

    slides.forEach(function (s, i) {
      s.classList.toggle("is-current", i === 0);
    });
    setCaption(carousel, slides[0], true);
    scheduleNext();
  }

  function startForScene(sceneEl, sceneDuration) {
    clearCarousels();
    if (!sceneEl) return;
    sceneEl.querySelectorAll("[data-carousel]").forEach(function (el) {
      bindCarousel(el, sceneDuration);
    });
  }

  window.ReelsCarousel = { startForScene: startForScene, clear: clearCarousels };

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) clearCarousels();
  });
})();