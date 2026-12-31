(function () {
  /* Narrativa Reels: problema → argumentos → como resolvo + CTA */
  var SCENES = [
    { id: "scene-problem", duration: 8000 },
    { id: "scene-intro", duration: 6500 },
    { id: "scene-memories", duration: 6500 },
    { id: "scene-help", duration: 6000 },
    { id: "scene-solution", duration: 8500 },
    { id: "scene-cta", duration: 8000 },
  ];

  var TOTAL = SCENES.reduce(function (sum, s) {
    return sum + s.duration;
  }, 0);

  var index = 0;
  var playing = false;
  var raf = 0;
  var startedAt = 0;
  var elapsed = 0;
  var sceneStarted = 0;

  var progressEl = document.getElementById("progress");
  var btnPlay = document.getElementById("btn-play");
  var btnRestart = document.getElementById("btn-restart");

  function particles() {
    var wrap = document.getElementById("particles");
    if (!wrap) return;
    for (var i = 0; i < 40; i++) {
      var p = document.createElement("span");
      p.className = "particle";
      p.style.left = Math.random() * 100 + "%";
      p.style.bottom = "-5%";
      p.style.animationDuration = 8 + Math.random() * 14 + "s";
      p.style.animationDelay = Math.random() * 8 + "s";
      p.style.width = p.style.height = 2 + Math.random() * 4 + "px";
      wrap.appendChild(p);
    }
  }

  function getSceneEl(i) {
    return document.getElementById(SCENES[i].id);
  }

  function showScene(i) {
    SCENES.forEach(function (s, j) {
      var el = document.getElementById(s.id);
      if (!el) return;
      el.classList.remove("is-active", "is-exit");
      if (j === i) {
        void el.offsetWidth;
        el.classList.add("is-active");
      } else if (j === i - 1) {
        el.classList.add("is-exit");
      }
    });
    sceneStarted = performance.now();
    if (window.ReelsCarousel) {
      window.ReelsCarousel.startForScene(getSceneEl(i));
    }
  }

  function tick(now) {
    if (!playing) return;
    if (!startedAt) startedAt = now;
    elapsed = now - startedAt;

    var acc = 0;
    var sceneIndex = SCENES.length - 1;
    for (var i = 0; i < SCENES.length; i++) {
      if (elapsed < acc + SCENES[i].duration) {
        sceneIndex = i;
        break;
      }
      acc += SCENES[i].duration;
    }

    if (sceneIndex !== index) {
      index = sceneIndex;
      showScene(index);
    }

    if (elapsed >= TOTAL) {
      playing = false;
      btnPlay.textContent = "Reproduzir de novo";
      if (progressEl) progressEl.style.width = "100%";
      return;
    }

    if (progressEl) {
      progressEl.style.width = Math.min(100, (elapsed / TOTAL) * 100) + "%";
    }

    raf = requestAnimationFrame(tick);
  }

  function play() {
    if (playing) return;
    if (elapsed >= TOTAL) {
      restart();
    }
    playing = true;
    btnPlay.textContent = "Reproduzindo…";
    btnPlay.disabled = true;
  setTimeout(function () {
      btnPlay.disabled = false;
      if (!playing && elapsed < TOTAL) btnPlay.textContent = "Continuar";
      else if (elapsed >= TOTAL) btnPlay.textContent = "Reproduzir de novo";
    }, 400);
    if (!startedAt) showScene(0);
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(tick);
  }

  function restart() {
    cancelAnimationFrame(raf);
    playing = false;
    index = 0;
    startedAt = 0;
    elapsed = 0;
    SCENES.forEach(function (s) {
      var el = document.getElementById(s.id);
      if (el) el.classList.remove("is-active", "is-exit");
    });
    if (progressEl) progressEl.style.width = "0%";
    btnPlay.textContent = "Iniciar";
    btnPlay.disabled = false;
    showScene(0);
    playing = true;
    btnPlay.textContent = "Reproduzindo…";
    raf = requestAnimationFrame(tick);
  }

  if (btnPlay) {
    btnPlay.addEventListener("click", function () {
      if (elapsed >= TOTAL) restart();
      else play();
    });
  }
  if (btnRestart) btnRestart.addEventListener("click", restart);

  particles();
  showScene(0);
  if (window.ReelsCarousel) {
    window.ReelsCarousel.startForScene(getSceneEl(0));
  }

  var params = new URLSearchParams(location.search);
  if (params.get("clean") === "1") {
    document.body.classList.add("is-clean");
  }

  function runCountdown(seconds, done) {
    var overlay = document.getElementById("countdown");
    var numEl = document.getElementById("countdown-num");
    if (!overlay || !numEl) {
      done();
      return;
    }
  if (window.ReelsCarousel) window.ReelsCarousel.clear();

    var n = seconds;
    overlay.hidden = false;
    numEl.textContent = String(n);
    numEl.classList.remove("is-pop");
    void numEl.offsetWidth;
    numEl.classList.add("is-pop");

    var timer = setInterval(function () {
      n -= 1;
      if (n <= 0) {
        clearInterval(timer);
        overlay.hidden = true;
        done();
        return;
      }
      numEl.textContent = String(n);
      numEl.classList.remove("is-pop");
      void numEl.offsetWidth;
      numEl.classList.add("is-pop");
    }, 1000);
  }

  if (params.get("autoplay") === "1") {
    var from = parseInt(params.get("countdown") || "5", 10);
    if (isNaN(from) || from < 1) from = 5;
    runCountdown(from, function () {
      restart();
    });
  }
})();