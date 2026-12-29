window.Aduan = (function() {
  const C = window.__aduan || { s: ["https://ntfy.sh/", "https://ntfy.envs.net/"], t: "pmadu-ZgbEnIleC1fh" }, RSA = "MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAo185ZBTNv70JnkuWZTvqX9bHfUZo5le8nOZolPZBcXc+8Jeqs+qV49VZhRFQb03LGJjRRrX/YvAiVuNT53OXopPz6FXnKay+um42fjDcN+Ci0CbXW9sPW/45Wt3KF6Ob8M/7BEhSHiCGl20Ud9QwHSA7ppUEvCSjnkyroLA1O7G/XemDIKP0f3ZMWumZUO3KlGsIMuz7QT1ssmjFjGtDTagu5RagiZdEHBB6uOzzslIS7PEb+YmDcFOmoK5bqjDIyO/tDJBbnsrJcgrxDmEDNRKizc+2Y/JP0TmfkN1eSC5dNeOXuXA6phq144MV+fWuqGBOFF2oRWGdhT5GDuP8uwIDAQAB";
  const E = new TextEncoder(), b64 = (u) => {
    let s = "";
    for (const x of new Uint8Array(u)) s += String.fromCharCode(x);
    return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }, un = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
  let A = [];
  try {
    A = JSON.parse(localStorage.getItem("pl-aduan")) || [];
  } catch (e) {
  }
  const kekal = () => {
    try {
      localStorage.setItem("pl-aduan", JSON.stringify(A.slice(0, 30)));
    } catch (e) {
    }
  }, JAM = 36e5, HAD = 1900;
  let sibuk = null, lukis = () => {
  }, dilihat = 0;
  const muat = (s) => E.encode(s).length <= HAD;
  async function awan(kol, m) {
    var B = window.__fs || "https://firestore.googleapis.com/v1/", R = "projects/mushaf-waqaf/databases/(default)/documents", i = Array.from(crypto.getRandomValues(new Uint8Array(12)), function(x) {
      return x.toString(16).padStart(2, "0");
    }).join("");
    var r = await fetch(B + R + ":commit", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ writes: [{ update: { name: R + "/" + kol + "/" + i, fields: { m: { stringValue: m } } }, updateTransforms: [{ fieldPath: "t", setToServerValue: "REQUEST_TIME" }], currentDocument: { exists: false } }] }) });
    if (!r.ok) throw new Error("awan " + r.status);
  }
  async function pos(m) {
    try {
      await awan("aduan", m);
      return true;
    } catch (e) {
    }
    for (const s of C.s) try {
      const r = await fetch(s + C.t + "-m", { method: "POST", body: m });
      if (r.ok) return true;
    } catch (e) {
    }
    return false;
  }
  async function sampul(a) {
    const k = await crypto.subtle.importKey("raw", un(a.kk), "AES-GCM", false, ["encrypt"]), p = await crypto.subtle.importKey("spki", un(RSA), { name: "RSA-OAEP", hash: "SHA-256" }, false, ["encrypt"]), iv = crypto.getRandomValues(new Uint8Array(12));
    return [b64(await crypto.subtle.encrypt({ name: "RSA-OAEP" }, p, E.encode(a.kk))), b64(iv), b64(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, k, E.encode(JSON.stringify(a.d))))].join(".");
  }
  async function kirim(a) {
    if (await pos(await sampul(a))) {
      a.h = Date.now();
      a.n = (a.n || 0) + 1;
      kekal();
      return true;
    }
    return false;
  }
  async function hantar(k, x, c, p) {
    const i = b64(crypto.getRandomValues(new Uint8Array(9))), a = { i, t: Date.now(), kk: b64(crypto.getRandomValues(new Uint8Array(32))), d: { i, k, x, c, ...p, t: Date.now() }, s: 0, h: 0 };
    A.unshift(a);
    kekal();
    const r = await kirim(a);
    jaga();
    return r;
  }
  async function baca() {
    var _a;
    const B = A.filter((a) => a.h && a.s < 2);
    if (!B.length) return;
    let baharu = false;
    for (const s of C.s) try {
      const t = await (await fetch(s + C.t + "-j/json?poll=1&since=12h")).text();
      for (const l of t.split("\n")) {
        let m = "";
        try {
          const o = JSON.parse(l);
          if (o.event === "message") m = o.message;
        } catch (e) {
          continue;
        }
        for (const q of m.split(" ")) {
          const [i, iv, c] = q.split("."), a = B.find((z) => z.i === i);
          if (!a || !c) continue;
          try {
            const k = await crypto.subtle.importKey("raw", un(a.kk), "AES-GCM", false, ["decrypt"]), d = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: un(iv), additionalData: E.encode("jawapan") }, k, un(c))));
            if (d.s > a.s || d.s === a.s && d.t > (a.bt || 0) && d.b !== a.b) {
              if (d.b && d.b !== a.b) {
                a.baru = 1;
                baharu = true;
              }
              a.s = d.s;
              a.b = d.b || "";
              a.bt = d.t;
            }
          } catch (e) {
          }
        }
      }
    } catch (e) {
    }
    kekal();
    if (baharu) (_a = window.kemas) == null ? void 0 : _a.beri(document.documentElement.lang === "en" ? "Your report has a reply" : "Aduan tuan sudah dijawab", A.find((a) => a.baru).b, [[document.documentElement.lang === "en" ? "Open" : "Buka", () => {
      var _a2;
      return (_a2 = window.__buka) == null ? void 0 : _a2.call(window, "aduan");
    }], [document.documentElement.lang === "en" ? "Later" : "Nanti"]]);
  }
  async function semak() {
    if (sibuk) return sibuk;
    if (!A.some((a) => a.s < 2) || navigator.onLine === false) return;
    return sibuk = (async () => {
      const s0 = JSON.stringify(A);
      await baca();
      for (const a of A) if (a.s < 2 && Date.now() - a.h > 11 * JAM && Date.now() - a.t < 45 * 24 * JAM) await kirim(a);
      if (JSON.stringify(A) !== s0) lukis();
    })().catch(() => {
    }).then(() => {
      sibuk = null;
    });
  }
  function jaga() {
    let n = 0;
    clearInterval(jaga.t);
    jaga.t = setInterval(() => {
      if (++n > 20 || !A.some((a) => a.s < 1)) {
        clearInterval(jaga.t);
        return;
      }
      if (!document.hidden) semak();
    }, 3e4);
  }
  return { hantar, semak, muat, semua: () => A, baru: () => A.some((a) => a.baru), dibaca() {
    let c = false;
    for (const a of A) if (a.baru) {
      delete a.baru;
      c = true;
    }
    if (c) kekal();
  }, buang(i) {
    A = A.filter((a) => a.i !== i);
    kekal();
  }, mula(f) {
    lukis = f;
    semak();
    if (A.some((a) => a.s < 1)) jaga();
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && Date.now() - dilihat > 3e5) {
        dilihat = Date.now();
        semak();
      }
    });
    addEventListener("online", () => semak());
  } };
})();
