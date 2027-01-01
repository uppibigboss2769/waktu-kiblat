(function() {
  var W = window, D = document;
  if (!W.K && W.Lesen && !W.Lesen.sah()) return;
  if (W.K) {
    try {
      if (W.K.pasang === false || JSON.parse(W.K.keadaan()).sah) return;
    } catch (e) {
    }
  }
  if (!D.body.animate) return;
  function bina() {
    var pendek = W.__intro === "pendek";
    var en = false;
    try {
      var b = /"bhs":"(ms|en)"/.exec(localStorage.getItem("waktu") || "");
      en = W.K ? !!JSON.parse(W.K.keadaan()).en : b ? b[1] === "en" : !/^(ms|id)/i.test(navigator.language || "");
    } catch (e) {
    }
    var diam = matchMedia("(prefers-reduced-motion: reduce)").matches;
    var s = D.createElement("style");
    s.textContent = "#intro{position:fixed;inset:0;z-index:99999;overflow:hidden;background:#0b3a78;color:#fff;font-family:'El Messiri',M,sans-serif;touch-action:none;--m:min(74vw,42vh);-webkit-user-select:none;user-select:none}#intro *{position:absolute;left:50%;top:42%;pointer-events:none}#intro .mlm{inset:0;left:0;top:0;background:radial-gradient(70% 52% at 50% 42%,#0c2b5e,#071a3d 62%,#040f26)}#intro .bt{left:0;top:0;width:100%;height:100%}#intro .bt i{width:3px;height:3px;border-radius:50%;background:#f8e6b4}#intro .hl{width:calc(var(--m)*2.1);height:calc(var(--m)*2.1);margin:calc(var(--m)*-1.05);border-radius:50%;background:radial-gradient(closest-side,#ffd98a8c,#f0b95538 42%,#f0b95500)}#intro .md{width:var(--m);height:var(--m);margin:calc(var(--m)/-2)}#intro .md img{left:0;top:0;width:100%;height:100%;border-radius:50%}#intro .gl{filter:brightness(.34) saturate(.55)}#intro .pc{left:0;top:0;width:100%;height:100%}#intro .pc i{left:50%;top:-2.500%;width:9%;height:9%;margin-left:-4.500%;border-radius:50%;background:radial-gradient(closest-side,#fffdf2,#ffe29a 38%,#ffcf6a00)}#intro svg{width:calc(var(--m)*.36);height:calc(var(--m)*.36);margin:calc(var(--m)*-.18)}#intro .nm{top:calc(42% + var(--m)*.5 + 5vh);left:0;width:100%;text-align:center;font-weight:700;font-size:clamp(30px,9vw,46px);line-height:1.15;letter-spacing:.2px}#intro .nm span,#intro .nm br{position:static}#intro .nm .n2{font-size:.78em;color:#ffe9b3}#intro .kt{top:calc(42% + var(--m)*.5 + 5vh + clamp(72px,21.600vw,111px));left:0;width:100%;text-align:center;font-weight:500;font-size:clamp(16px,4.600vw,21px);color:#ffe3a1}@media(max-height:480px){#intro{--m:52vh}#intro *{top:36%}#intro .mlm,#intro .bt,#intro .md img,#intro .pc{top:0}#intro .nm{top:calc(36% + 29vh);font-size:28px}#intro .kt{top:calc(36% + 29vh + 66px);font-size:16px}}";
    D.head.appendChild(s);
    var I = D.createElement("div"), bt = "", R = [[12, 9], [27, 17], [41, 7], [63, 12], [84, 8], [92, 21], [7, 30], [95, 43], [5, 55], [90, 63], [16, 72], [78, 78], [33, 88], [60, 93], [88, 90], [10, 92]];
    R.forEach(function(q2, i) {
      bt += '<i style="left:' + q2[0] + "%;top:" + q2[1] + "%;opacity:" + (0.35 + i % 4 * 0.18) + '"></i>';
    });
    I.id = "intro";
    I.setAttribute("aria-hidden", "true");
    I.innerHTML = '<div class="mlm"></div><div class="bt">' + bt + '</div><div class="hl"></div><div class="md"><img class="gl" src="medali.webp" alt=""><img class="tr" src="medali.webp" alt=""><div class="pc"><i></i></div></div><svg viewBox="0 0 100 100"><defs><linearGradient id="ig" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe6a6"/><stop offset="1" stop-color="#eda84c"/></linearGradient></defs><path fill="url(#ig)" d="M62 6A46 46 0 1 0 94 68 38 38 0 1 1 62 6z"/></svg><div class="nm"><span>Muslim Torch</span><br><span class="n2">Pelita Muslim</span></div><div class="kt">' + (en ? "Light for every prayer time" : "Cahaya bagi setiap waktu") + "</div>";
    D.body.appendChild(I);
    var q = function(x) {
      return I.querySelector(x);
    }, T = q(".tr"), habis = false, A = [], raf = 0, E = "cubic-bezier(.22,.8,.3,1)";
    function an(e, k, d, t, z) {
      var a = e.animate(k, { duration: d, delay: t || 0, easing: z || E, fill: "both" });
      A.push(a);
      return a;
    }
    function buang() {
      if (I.parentNode) I.remove();
      s.remove();
      cancelAnimationFrame(raf);
      if (kini === o) kini = null;
    }
    function tutup(cepat) {
      if (habis) return;
      habis = true;
      var d = cepat || diam ? 200 : 560;
      if (!diam && !cepat) {
        an(q(".md"), [{ transform: "scale(1)" }, { transform: "scale(2.7)" }], d, 0, "cubic-bezier(.5,0,.8,.4)");
        an(q("svg"), [{ transform: "scale(1)", opacity: 1 }, { transform: "scale(3.4)", opacity: 0 }], d * 0.8, 0, "ease-in");
        an(q(".nm"), [{ opacity: 1 }, { opacity: 0 }], d * 0.4);
        an(q(".kt"), [{ opacity: 1 }, { opacity: 0 }], d * 0.4);
      }
      I.animate([{ opacity: 1 }, { opacity: 1, offset: cepat || diam ? 0 : 0.35 }, { opacity: 0 }], { duration: d, fill: "both", easing: "ease-out" }).onfinish = buang;
      setTimeout(buang, d + 250);
    }
    function sapu(d, t) {
      var m0 = performance.now() + t;
      (function f(n) {
        var x = Math.max(0, Math.min(1, (n - m0) / d)), e = x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2, a = e * 372 - 12, g = a >= 360 ? "none" : "conic-gradient(#000 " + Math.max(0, a) + "deg,transparent " + Math.max(0, a + 12) + "deg)";
        T.style.webkitMaskImage = g;
        T.style.maskImage = g;
        q(".pc").style.transform = "rotate(" + Math.max(0, a + 6) + "deg)";
        if (x < 1 && !habis) raf = requestAnimationFrame(f);
        else if (!habis) {
          T.style.webkitMaskImage = T.style.maskImage = "none";
        }
      })(performance.now());
    }
    function sembunyi() {
      T.style.webkitMaskImage = T.style.maskImage = "linear-gradient(transparent,transparent)";
      [q(".nm"), q(".kt"), q(".pc"), q(".hl")].forEach(function(e) {
        e.style.opacity = 0;
      });
      q("svg").style.opacity = pendek || diam ? 1 : 0;
    }
    function mula() {
      if (habis) return;
      if (diam) {
        T.style.webkitMaskImage = T.style.maskImage = "none";
        [".nm", ".kt", ".hl"].forEach(function(x) {
          q(x).style.opacity = 1;
        });
        setTimeout(tutup, pendek ? 500 : 1100);
        return;
      }
      if (pendek) {
        T.style.webkitMaskImage = T.style.maskImage = "none";
        an(T, [{ opacity: 0 }, { opacity: 1 }], 320);
        an(q(".hl"), [{ opacity: 0, transform: "scale(.6)" }, { opacity: 1, transform: "scale(1)" }], 420);
        an(q(".nm"), [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], 320, 60);
        setTimeout(tutup, 560);
        return;
      }
      an(q("svg"), [{ opacity: 0, transform: "translateY(46%) scale(.8) rotate(-16deg)" }, { opacity: 1, transform: "none" }], 820);
      an(q(".hl"), [{ opacity: 0, transform: "scale(.35)" }, { opacity: 0.65, transform: "scale(.7)", offset: 0.45 }, { opacity: 1, transform: "scale(1)" }], 1700, 220);
      an(q(".pc"), [{ opacity: 0 }, { opacity: 1, offset: 0.12 }, { opacity: 1, offset: 0.9 }, { opacity: 0 }], 1160, 560, "linear");
      sapu(1100, 580);
      an(q(".md"), [{ transform: "scale(.94)" }, { transform: "scale(1)" }], 1700, 200);
      an(q(".nm"), [{ opacity: 0, transform: "translateY(18px)" }, { opacity: 1, transform: "none" }], 620, 1180);
      an(q(".kt"), [{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], 620, 1360);
      setTimeout(tutup, 2480);
    }
    sembunyi();
    I.addEventListener("pointerdown", function(e) {
      e.preventDefault();
      e.stopPropagation();
      o.jalan = true;
      tutup(true);
    });
    ["click", "touchstart", "touchend"].forEach(function(n) {
      I.addEventListener(n, function(e) {
        e.stopPropagation();
      });
    });
    var o = { jalan: false, buang, main: function() {
      if (o.jalan) return;
      o.jalan = true;
      var g = function() {
        requestAnimationFrame(function() {
          requestAnimationFrame(mula);
        });
      }, t = 0, z = function() {
        if (!t++) g();
      };
      if (T.decode) T.decode().then(z, z);
      setTimeout(z, T.decode ? 1600 : 0);
      setTimeout(function() {
        if (kini === o) tutup(true);
      }, 6500);
    } };
    return o;
  }
  var kini = null, abai = false;
  function baca(k) {
    try {
      return +sessionStorage.getItem(k) || 0;
    } catch (e) {
      return 0;
    }
  }
  W.Intro = { sedia: function() {
    if (!kini && !W.K && (!W.Lesen || W.Lesen.sah())) kini = bina();
  }, main: function() {
    this.sedia();
    if (kini) kini.main();
  }, batal: function() {
    if (kini && !kini.jalan) kini.buang();
  } };
  addEventListener("pagehide", function() {
    W.Intro.batal();
    abai = true;
    try {
      if (!W.K) sessionStorage.setItem("intro", Date.now());
    } catch (e) {
    }
  });
  addEventListener("pageshow", function(e) {
    if (e.persisted) setTimeout(function() {
      abai = false;
    }, 500);
  });
  D.addEventListener("visibilitychange", function() {
    if (W.K || W.Asli && !W.Asli.web) {
      if (!D.hidden) setTimeout(function() {
        if (kini && !kini.jalan) W.Intro.main();
      }, 1500);
      return;
    }
    if (D.hidden) {
      if (!abai) W.Intro.sedia();
    } else if (abai) abai = false;
    else W.Intro.main();
  });
  if (!W.__intro && (Date.now() - baca("intro") < 4e3 || /akaun/.test(location.hash))) return;
  kini = bina();
  if (D.readyState === "complete") kini.main();
  else {
    var k0 = kini;
    addEventListener("load", function() {
      k0.main();
    });
    setTimeout(function() {
      k0.main();
    }, 1600);
  }
})();
