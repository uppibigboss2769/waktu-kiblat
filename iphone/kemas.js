(function() {
  var V = window.VERSI, N = window.Asli, WEB = !!(N && N.web), APK = !!N && !WEB;
  if (!N) return;
  var LAMAN = window.__laman || "https://uppibigboss2769.github.io/waktu-kiblat/", en = function() {
    return document.documentElement.lang === "en";
  }, L = function(m, e) {
    return en() ? e : m;
  }, simpan = function(k, v) {
    try {
      localStorage.setItem("k_" + k, v);
    } catch (e) {
    }
  }, baca = function(k) {
    try {
      return localStorage.getItem("k_" + k);
    } catch (e) {
      return null;
    }
  };
  var bar = document.createElement("div");
  bar.id = "kms";
  bar.hidden = true;
  bar.setAttribute("role", "status");
  document.body.appendChild(bar);
  function tutup() {
    bar.hidden = true;
  }
  function tunjuk(t, x, B) {
    bar.textContent = "";
    var b = document.createElement("b");
    b.textContent = t;
    bar.appendChild(b);
    if (Array.isArray(x)) {
      var u = document.createElement("ul");
      x.slice(0, 4).forEach(function(s) {
        var l = document.createElement("li");
        l.textContent = s;
        u.appendChild(l);
      });
      bar.appendChild(u);
    } else if (x) {
      var p = document.createElement("p");
      p.textContent = x;
      bar.appendChild(p);
    }
    var d = document.createElement("div");
    B.forEach(function(q, i) {
      var k = document.createElement("button");
      k.textContent = q[0];
      if (!i) k.className = "u";
      k.onclick = q[1];
      d.appendChild(k);
    });
    if (B.length) bar.appendChild(d);
    bar.hidden = false;
  }
  function kata(s) {
    var e = document.getElementById("vst");
    if (e) e.textContent = s;
  }
  async function pasang(d) {
    if (APK) {
      location.href = LAMAN + "Pelita-Muslim.apk";
      tunjuk(L("Memuat turun versi " + d.v, "Downloading version " + d.v), L("Selepas siap, buka fail itu dan tekan Kemas kini. Tetapan tuan kekal.", "When it is done, open the file and tap Update. Your settings are kept."), [[L("Faham", "OK"), tutup]]);
      return;
    }
    tunjuk(L("Sedang mengemas kini…", "Updating…"), "", []);
    try {
      var r = await navigator.serviceWorker.getRegistration();
      if (!r) throw 0;
      await r.update();
      for (var i = 0; i < 240 && !r.waiting; i++) {
        if (!r.installing && i > 8) break;
        await new Promise(function(f) {
          setTimeout(f, 500);
        });
      }
      if (!r.waiting) throw 0;
      r.waiting.postMessage("guna");
      setTimeout(function() {
        location.reload();
      }, 6e3);
    } catch (e) {
      tunjuk(L("Kemas kini belum berjaya", "The update did not finish"), L("Semak internet dan cuba lagi.", "Check the internet and try again."), [[L("Cuba lagi", "Try again"), function() {
        pasang(d);
      }], [L("Nanti", "Later"), tutup]]);
    }
  }
  var akhir = 0, tekan = false, papar = 0, paparT = 0;
  async function semak(paksa) {
    if (!paksa && !tekan && Date.now() - akhir < 25e3) return;
    if (document.querySelector(".mula,#kel") && !paksa) {
      setTimeout(semak, 3e3);
      return;
    }
    akhir = Date.now();
    var d;
    if (paksa) kata(L("Menyemak…", "Checking…"));
    try {
      var r = await fetch((APK ? LAMAN : "") + "versi.json?t=" + Math.floor(Date.now() / 6e4), { cache: "no-store" });
      if (!r.ok) throw 0;
      d = await r.json();
    } catch (e) {
      akhir = 0;
      if (paksa) kata(L("Tidak dapat menyemak. Semak internet.", "Could not check. Check the internet."));
      return;
    }
    if (!(d.n > V.n)) {
      tekan = false;
      if (paksa) kata(L("Ini sudah versi terkini.", "This is the latest version."));
      return;
    }
    if (!paksa && !tekan && papar === d.n && Date.now() - paparT < 36e5) return;
    if (paksa) kata("");
    if (!tekan && !paksa) {
      var q = (baca("nanti") || "0 0").split(" ");
      if (+q[0] === d.n && Date.now() - q[1] < 864e5) return;
    }
    tekan = false;
    papar = d.n;
    paparT = Date.now();
    tunjuk(L("Versi baharu " + d.v + " sudah ada", "New version " + d.v + " is available"), en() && d.en || d.baharu || [], [[L("Kemas kini", "Update"), function() {
      pasang(d);
    }], [L("Nanti", "Later"), function() {
      simpan("nanti", d.n + " " + Date.now());
      tutup();
    }]]);
  }
  async function boleh() {
    if (!WEB || !("Notification" in window) || !navigator.serviceWorker || Notification.permission === "denied") return false;
    var r = await navigator.serviceWorker.getRegistration();
    return !!(r && r.periodicSync);
  }
  async function daftar() {
    try {
      if (WEB && "Notification" in window && Notification.permission === "granted") {
        var r = await navigator.serviceWorker.ready;
        if (r.periodicSync) await r.periodicSync.register("versi", { minInterval: 432e5 });
      }
    } catch (e) {
    }
  }
  window.kemas = { beri: function(t, x, B) {
    tunjuk(t, x, B.map(function(q) {
      return [q[0], function() {
        tutup();
        if (q[1]) q[1]();
      }];
    }));
  }, semak, dariNotis: function() {
    tekan = true;
    semak();
  }, boleh, hidup: async function() {
    if (await Notification.requestPermission() === "granted") {
      await daftar();
      kata(L("Pemberitahuan versi baharu dihidupkan.", "New version alerts are on."));
    }
  } };
  var dulu = +(baca("versi") || V.n);
  simpan("versi", V.n);
  if (dulu < V.n) setTimeout(function f() {
    if (document.querySelector(".mula,#kel")) {
      setTimeout(f, 1e3);
      return;
    }
    tunjuk(L("Sudah dikemas kini ke versi " + V.v, "Updated to version " + V.v), en() ? V.en : V.baharu, [[L("Faham", "OK"), tutup]]);
  }, 1200);
  if (WEB && navigator.serviceWorker) {
    var ada = !!navigator.serviceWorker.controller, sekali = false;
    navigator.serviceWorker.addEventListener("controllerchange", function() {
      if (ada && !sekali) {
        sekali = true;
        location.reload();
      }
      ada = true;
    });
    navigator.serviceWorker.addEventListener("message", function(e) {
      if (e.data === "baharu") kemas.dariNotis();
    });
    daftar();
  }
  if (APK && N.baharu && N.baharu() || /[?&]baharu=1/.test(location.search)) tekan = true;
  setTimeout(semak, 3500);
  document.addEventListener("visibilitychange", function() {
    if (!document.hidden) semak();
  });
  addEventListener("online", function() {
    semak();
  });
  setInterval(function() {
    if (!document.hidden) semak();
  }, window.__minit || 6e4);
})();
