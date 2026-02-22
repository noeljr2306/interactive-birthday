/* =========================================
   BIRTHDAY EXPERIENCE ENGINE
========================================= */

const App = (() => {
  let blown = false;
  let effectsLayer;

  /* =========================================
     INIT
  ========================================= */

  function init() {
    effectsLayer = document.getElementById("effectsLayer") || document.body;

    Starfield.init();
    ShootingStars.init();
    BlowDetection.init();
    CakeInteraction.init();
  }

  /* =========================================
     STARFIELD MODULE
  ========================================= */

  const Starfield = (() => {
    let canvas, ctx, stars = [];

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    function initStars() {
      stars = [];
      for (let i = 0; i < 230; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: Math.random() * 1.5 + 0.3,
          speed: Math.random() * 0.008 + 0.003,
          phase: Math.random() * Math.PI * 2,
          color: ["#ffffff", "#c8b8ff", "#ffe599", "#f0a8c8", "#7fffd4"][
            Math.floor(Math.random() * 5)
          ],
        });
      }
    }

    function draw(t) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let s of stars) {
        const a = ((Math.sin(t * s.speed + s.phase) + 1) / 2) * 0.65 + 0.1;

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = a;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
    }

    function animate(t) {
      draw(t * 0.001);
      requestAnimationFrame(animate);
    }

    function initModule() {
      canvas = document.getElementById("starfield");
      ctx = canvas.getContext("2d");

      resize();
      window.addEventListener("resize", resize);

      initStars();
      requestAnimationFrame(animate);
    }

    return { init: initModule };
  })();

  /* =========================================
     SHOOTING STARS MODULE
  ========================================= */

  const ShootingStars = (() => {
    function launch() {
      const ss = document.createElement("div");
      ss.className = "shooting-star";

      const len = Math.random() * 120 + 60;
      const dur = Math.random() * 0.7 + 0.5;

      ss.style.cssText = `
        left:${Math.random() * 80 + 5}%;
        top:${Math.random() * 40}%;
        height:${len}px;
        --angle:${Math.random() * 30 + 30}deg;
        --travel:${len + 200}px;
        animation-duration:${dur}s;
        opacity:0;
      `;

      effectsLayer.appendChild(ss);
      setTimeout(() => ss.remove(), dur * 1000 + 200);
    }

    function initModule() {
      setInterval(() => {
        if (Math.random() > 0.35) launch();
      }, 2800);
    }

    return { init: initModule };
  })();

  /* =========================================
     BLOW DETECTION MODULE
  ========================================= */

  const BlowDetection = (() => {
    async function initModule() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const src = audioCtx.createMediaStreamSource(stream);
        const analyser = audioCtx.createAnalyser();

        analyser.fftSize = 256;
        src.connect(analyser);

        const buf = new Uint8Array(analyser.frequencyBinCount);
        let count = 0;

        function check() {
          if (blown) return;

          analyser.getByteFrequencyData(buf);
          const avg = buf.reduce((a, b) => a + b, 0) / buf.length;

          if (avg > 35) count++;
          else count = 0;

          if (count > 5) {
            CakeInteraction.extinguish();
            return;
          }

          requestAnimationFrame(check);
        }

        check();
      } catch (e) {
        // Mic not available — fallback to click
      }
    }

    return { init: initModule };
  })();

  /* =========================================
     CAKE INTERACTION MODULE
  ========================================= */

  const CakeInteraction = (() => {

    function extinguish() {
      if (blown) return;
      blown = true;

      const flameSvg = document.getElementById("flameSvg");
      const flameGlow = document.getElementById("flameGlow");
      const candleAmbient = document.getElementById("candleAmbient");
      const stage = document.getElementById("stage");
      const blowHint = document.getElementById("blowHint");

      blowHint.style.opacity = "0";
      blowHint.style.pointerEvents = "none";

      /* PHASE 1 */
      flameSvg.style.transition = "none";
      flameSvg.style.animation =
        "fFlicker 0.06s ease-in-out infinite alternate, fSway 0.4s ease-in-out infinite";
      flameGlow.style.opacity = "0.5";

      /* PHASE 2 */
      setTimeout(() => {
        flameSvg.style.transition = "transform 1.4s ease, opacity 0.4s ease";
        flameSvg.style.transform = "scaleY(0.35) scaleX(0.6) translateY(10px)";
        flameGlow.style.opacity = "0.2";
        candleAmbient.style.opacity = "0.3";
      }, 1200);

      /* PHASE 3 */
      setTimeout(() => {
        flameSvg.style.transition = "transform 0.5s ease";
        flameSvg.style.transform = "scaleY(0.7) scaleX(0.85) translateY(4px)";
        flameGlow.style.opacity = "0.55";
        candleAmbient.style.opacity = "0.6";
      }, 2800);

      /* PHASE 4 */
      setTimeout(() => {
        flameSvg.style.transition = "transform 1.8s ease, opacity 1.8s ease";
        flameSvg.style.transform = "scaleY(0) scaleX(0) translateY(20px)";
        flameSvg.style.opacity = "0";
        flameGlow.style.opacity = "0";
        candleAmbient.style.opacity = "0";
      }, 3800);

      /* SMOKE */
      setTimeout(() => Effects.spawnSmoke(), 5000);

      /* OVERLAY */
      setTimeout(() => {
        stage.style.transition = "opacity 2.5s ease";
        stage.style.opacity = "0";

        setTimeout(() => {
          stage.style.display = "none";
          document.getElementById("loveOverlay").classList.add("show");

          setTimeout(Effects.spawnHearts, 2000);
          setTimeout(Effects.spawnConfetti, 2500);
        }, 2600);

      }, 7500);
    }

    function initModule() {
      document
        .getElementById("cakeScene")
        .addEventListener("click", extinguish);

      document
        .getElementById("blowHint")
        .addEventListener("click", extinguish);
    }

    return { init: initModule, extinguish };
  })();

  /* =========================================
     EFFECTS MODULE
  ========================================= */

  const Effects = (() => {

    function spawnSmoke() {
      const flameWrap = document.getElementById("flameWrap");
      const rect = flameWrap.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top;

      for (let i = 0; i < 14; i++) {
        setTimeout(() => {
          const s = document.createElement("div");
          s.className = "smoke";

          const sz = Math.random() * 16 + 10;

          s.style.cssText = `
            width:${sz}px;
            height:${sz}px;
            left:${cx - sz / 2}px;
            top:${cy}px;
            --sx:${(Math.random() - 0.5) * 90}px;
            animation-duration:${2.5 + Math.random() * 1}s;
          `;

          effectsLayer.appendChild(s);
          setTimeout(() => s.remove(), 3800);

        }, i * 140);
      }
    }

    function spawnHearts() {
      const emojis = ["💜","🌸","✨","💛","🤍","🌙","💖","⭐","🌟","🫧"];

      for (let i = 0; i < 30; i++) {
        setTimeout(() => {
          const h = document.createElement("div");
          h.className = "heart-float";
          h.textContent = emojis[Math.floor(Math.random() * emojis.length)];

          const dur = 4 + Math.random() * 3;

          h.style.cssText = `
            left:${Math.random() * 90 + 5}%;
            bottom:${5 + Math.random() * 15}%;
            font-size:${Math.random() * 16 + 12}px;
            animation-duration:${dur}s;
          `;

          effectsLayer.appendChild(h);
          setTimeout(() => h.remove(), dur * 1000);

        }, i * 180);
      }
    }

    function spawnConfetti() {
      const colors = ["#c8b8ff","#f0a8c8","#ffe599","#7fffd4","#ffffff","#d870a0","#9b7fd4"];

      for (let i = 0; i < 75; i++) {
        setTimeout(() => {
          const c = document.createElement("div");
          c.className = "confetti-p";

          const dur = 3 + Math.random() * 2.5;
          const sz = Math.random() * 7 + 4;

          c.style.cssText = `
            left:${Math.random() * 100}%;
            top:-8px;
            width:${sz}px;
            height:${sz}px;
            background:${colors[Math.floor(Math.random() * colors.length)]};
            border-radius:${Math.random() > 0.5 ? "50%" : "2px"};
            opacity:${Math.random() * 0.5 + 0.5};
            animation-duration:${dur}s;
            animation-delay:${Math.random() * 1.5}s;
          `;

          effectsLayer.appendChild(c);
          setTimeout(() => c.remove(), (dur + 2) * 1000);

        }, i * 55);
      }
    }

    return { spawnSmoke, spawnHearts, spawnConfetti };
  })();

  return { init };

})();

/* =========================================
   START APP
========================================= */

document.addEventListener("DOMContentLoaded", App.init);