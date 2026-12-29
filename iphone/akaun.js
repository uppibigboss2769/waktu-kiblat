window.Akaun = (function() {
  const AW = window.__awan || { k: "AIzaSyBC0fYmZVZ4-GwebGsb6EqzxTxrtrwoM0U", p: "mushaf-waqaf", c: "495386892245-lfapr2168aje10mt72su813qfqiapvar.apps.googleusercontent.com" }, ALM = "https://uppibigboss2769.github.io/mushaf-waqaf/", IT = "pelitamuslim", N = window.Asli || null, WEB = !!(N && N.web), APK = !!N && !WEB;
  const st = (k, v) => {
    try {
      if (v === void 0) return localStorage.getItem(k);
      localStorage.setItem(k, v);
    } catch (e) {
    }
    return null;
  }, buang = (k) => {
    try {
      localStorage.removeItem(k);
    } catch (e) {
    }
  }, J = (k, o) => {
    try {
      return JSON.parse(st(k) || "null") || o;
    } catch (e) {
      return o;
    }
  };
  const b64 = (u) => btoa(String.fromCharCode(...new Uint8Array(u))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""), un64 = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
  const L = (m, e) => BHS === "en" ? e : m;
  let H = null, T = {}, V = {}, ZR = null, jwt = null, luput = 0, kerja = null, lagi = 0, mod = "", siapT = 0, tj = 0, akhir = 0, bisu = false;
  const ini = () => J("pl-awan", null), bar = (t, x, B) => {
    var _a;
    return (_a = window.kemas) == null ? void 0 : _a.beri(t, x, B || [[L("Faham", "OK")]]);
  };
  class Tamat extends Error {
  }
  const minta = async (u, o = {}) => {
    const r = await fetch(u, o), t = await r.text();
    let d = {};
    try {
      d = JSON.parse(t);
    } catch (e) {
    }
    const x = d.error;
    return { ok: r.ok, st: r.status, d, e: x ? (x.status && x.status !== "INVALID_ARGUMENT" ? x.status + " " : "") + (x.message || x) : "" };
  };
  const hantarJ = (u, b, h = {}) => minta(u, { method: "POST", headers: { "Content-Type": "application/json", ...h }, body: JSON.stringify(b) });
  const kekal = () => st("pl-masa", JSON.stringify({ T, V }));
  function catat() {
    if (!H || bisu) return;
    const v = H.nilai(), n = Date.now();
    let c = false;
    for (const k in v) {
      const j = JSON.stringify(v[k]);
      if (V[k] === j) continue;
      if (k === "ubah" && v[k] === null && V[k] && JSON.parse(V[k]) && JSON.parse(V[k]).k !== H.negara()) {
        V[k] = j;
        c = true;
        continue;
      }
      V[k] = j;
      T[k] = Math.max(n, (T[k] || 0) + 1);
      c = true;
    }
    if (c) {
      kekal();
      nanti(2500);
    }
  }
  async function kunci() {
    if (jwt && Date.now() < luput - 6e4) return jwt;
    const a = ini();
    if (!a) throw new Tamat();
    const r = await minta((AW.s || "https://securetoken.googleapis.com") + "/v1/token?key=" + AW.k, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: "grant_type=refresh_token&refresh_token=" + encodeURIComponent(a.rt) });
    if (!r.ok) {
      if (/TOKEN_EXPIRED|USER_DISABLED|USER_NOT_FOUND|INVALID_REFRESH_TOKEN|INVALID_GRANT/i.test(r.e)) {
        buang("pl-awan");
        jwt = null;
        mod = "tamat";
        throw new Tamat();
      }
      throw Error(r.e || r.st);
    }
    const b = ini();
    if (!b || b.uid !== a.uid) throw new Tamat();
    b.rt = r.d.refresh_token || b.rt;
    st("pl-awan", JSON.stringify(b));
    jwt = r.d.id_token;
    luput = Date.now() + (+r.d.expires_in || 3600) * 1e3;
    return jwt;
  }
  const akar = () => (AW.f || "https://firestore.googleapis.com") + `/v1/projects/${AW.p}/databases/(default)/documents`, kep = async () => ({ Authorization: "Bearer " + await kunci() });
  async function sekali() {
    var _a;
    const a = ini();
    if (!a) throw new Tamat();
    for (let i = 0; i < 5; i++) {
      const r = await minta(akar() + "/pengguna/" + a.uid, { headers: await kep(), cache: "no-store" });
      if (r.st === 401) {
        jwt = null;
        continue;
      }
      if (!r.ok && r.st !== 404) throw Error(r.e || r.st);
      let d = { s: [], x: {}, h: null }, t = "";
      if (r.ok) {
        t = r.d.updateTime;
        try {
          d = JSON.parse(r.d.fields.data.stringValue) || d;
        } catch (e) {
          throw Error("data");
        }
      }
      if (!Array.isArray(d.s)) d.s = [];
      if (((_a = ini()) == null ? void 0 : _a.uid) !== a.uid) throw new Tamat();
      const o = d.s.find((x) => x && x.id === IT);
      let R = {};
      try {
        R = JSON.parse(o.z) || {};
      } catch (e) {
      }
      const v = H.nilai(), K = {}, G = {};
      let ubah = false;
      for (const k of /* @__PURE__ */ new Set([...Object.keys(R), ...Object.keys(v)])) {
        const q = Array.isArray(R[k]) ? R[k] : null, tl = T[k] || 0;
        if (q && (q[0] >= tl || !(k in v))) {
          K[k] = q;
          if (k in v && q[0] > tl && JSON.stringify(q[1]) !== V[k]) G[k] = q[1];
          if (k in v) T[k] = q[0];
        } else if (tl > 0) {
          K[k] = [tl, v[k]];
          ubah = true;
        }
      }
      if (Object.keys(G).length) {
        bisu = true;
        try {
          H.guna(G);
        } finally {
          bisu = false;
        }
      }
      const w = H.nilai();
      for (const k in w) V[k] = JSON.stringify(w[k]);
      kekal();
      if (!ubah) return;
      const n = Math.max(0, ...Object.values(K).map((q) => +q[0] || 0)), B = { id: IT, n: "~Pelita Muslim", k: "p", u: n, q: n, d: 0, z: JSON.stringify(K) };
      d.s = [...d.s.filter((x) => x && x.id !== IT), B].sort((p, q) => p.id < q.id ? -1 : 1);
      if (!d.x) d.x = {};
      const s = await hantarJ(akar() + ":commit", { writes: [{ update: { name: `projects/${AW.p}/databases/(default)/documents/pengguna/${a.uid}`, fields: { data: { stringValue: JSON.stringify(d) }, v: { integerValue: "1" } } }, currentDocument: t ? { updateTime: t } : { exists: false } }] }, await kep());
      if (s.ok) return;
      if (s.st === 401) jwt = null;
      else if (!(s.st === 409 || s.st === 404 || s.st === 412 || /FAILED_PRECONDITION|ALREADY_EXISTS|ABORTED/.test(s.e))) throw Error(s.e || s.st);
      await new Promise((f) => setTimeout(f, 150 + Math.random() * 500 * (i + 1)));
    }
    throw Error("sibuk");
  }
  function segerak() {
    if (!ini() || !H) return Promise.resolve();
    if (kerja) {
      lagi = 1;
      return kerja;
    }
    clearTimeout(tj);
    mod = "jalan";
    papar();
    return kerja = sekali().then(() => {
      siapT = Date.now();
      mod = "siap";
    }, (e) => {
      if (!(e instanceof Tamat)) mod = navigator.onLine === false || e instanceof TypeError ? "luar" : "gagal";
      else if (mod === "jalan") mod = "";
    }).then(() => {
      kerja = null;
      akhir = Date.now();
      papar();
      if (lagi) {
        lagi = 0;
        return segerak();
      }
    });
  }
  function nanti(ms) {
    if (!ini()) return;
    clearTimeout(tj);
    tj = setTimeout(segerak, ms);
  }
  async function masuk() {
    const R = (n) => b64(crypto.getRandomValues(new Uint8Array(n))), m = { n: R(24), t: Date.now() };
    if (APK) {
      const k = await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveKey"]);
      m.j = await crypto.subtle.exportKey("jwk", k.privateKey);
      m.st = "a." + R(12) + "." + b64(await crypto.subtle.exportKey("raw", k.publicKey)) + "." + (N.skim ? N.skim() : "u");
    } else m.st = "w." + R(12) + ".p";
    m.h = [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(m.n)))].map((x) => x.toString(16).padStart(2, "0")).join("");
    st("pl-mula", JSON.stringify(m));
    if (!st("pl-mula")) {
      bar(L("Pelayar ini tidak membenarkan simpanan kekal", "This browser does not allow storage"));
      return;
    }
    location.href = (AW.o || "https://accounts.google.com/o/oauth2/v2/auth") + "?" + new URLSearchParams({ client_id: AW.c, redirect_uri: AW.r || ALM + "masuk.html", response_type: "id_token", scope: "openid email profile", nonce: m.h, state: m.st, prompt: "select_account" });
  }
  const gagal = (k) => bar(L("Log masuk belum berjaya", "Sign-in did not finish"), L("Semak internet dan cuba lagi.", "Check the internet and try again.") + (k ? " (" + String(k).slice(0, 60) + ")" : ""), [[L("Cuba lagi", "Try again"), masuk], [L("Nanti", "Later")]]);
  async function terima(t) {
    const m = J("pl-mula", null);
    if (!m || Date.now() - m.t > 18e5) return;
    let id;
    try {
      if (m.j) {
        const C = { name: "ECDH", namedCurve: "P-256" }, [e, iv, c] = t.split(".").map(un64), priv = await crypto.subtle.importKey("jwk", m.j, C, false, ["deriveKey"]), pub = await crypto.subtle.importKey("raw", e, C, false, []), k = await crypto.subtle.deriveKey({ name: "ECDH", public: pub }, priv, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
        id = new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv, additionalData: new TextEncoder().encode(m.st) }, k, c));
      } else {
        const q = new URLSearchParams(t);
        if (q.get("state") !== m.st) return;
        if (!q.get("id_token")) {
          buang("pl-mula");
          return;
        }
        id = q.get("id_token");
      }
      if (JSON.parse(new TextDecoder().decode(un64(id.split(".")[1]))).nonce !== m.h) return;
    } catch (e) {
      return;
    }
    let r;
    const cuba = (n) => hantarJ((AW.a || "https://identitytoolkit.googleapis.com") + "/v1/accounts:signInWithIdp?key=" + AW.k, { postBody: new URLSearchParams({ id_token: id, providerId: "google.com", ...n ? { nonce: n } : {} }).toString(), requestUri: ALM, returnSecureToken: true, returnIdpCredential: false });
    try {
      r = await cuba(m.n);
      if (!r.ok && /NONCE/i.test(r.e)) r = await cuba();
    } catch (e) {
      gagal();
      return;
    }
    buang("pl-mula");
    const d = r.d;
    if (!r.ok || !d.refreshToken) {
      gagal(r.e || r.st);
      return;
    }
    jwt = d.idToken;
    luput = Date.now() + (+d.expiresIn || 3600) * 1e3;
    pakai({ uid: d.localId, e: d.email || "", rt: d.refreshToken });
    serah();
    await segerak();
    bar(L("Log masuk berjaya", "Signed in"), mod === "siap" ? L("Tetapan tuan kini ada dalam akaun ini. Log masuk dengan akaun yang sama pada peranti lain.", "Your settings are now in this account. Sign in with the same account on your other devices.") : L("Tetapan akan disegerakkan apabila internet stabil.", "Your settings will sync when the internet is steady."));
  }
  function pakai(a) {
    const p = st("pl-pemilik");
    if (p && p !== a.uid) for (const k in T) T[k] = T[k] ? 1 : 0;
    st("pl-pemilik", a.uid);
    buang("pl-tutup");
    st("pl-awan", JSON.stringify(a));
    mod = "";
    papar(true);
  }
  function serah() {
    const a = ini();
    if (!a) return;
    const t = a.uid + Date.now();
    if (APK) {
      N.akaun && N.akaun(JSON.stringify({ uid: a.uid, e: a.e, rt: a.rt, t }));
      return;
    }
    const p = st("awan-pemilik");
    if (!st("awan") && (!p || p === a.uid)) {
      if (!p) st("simpanan-padam", "{}");
      st("awan-pemilik", a.uid);
      st("awan", JSON.stringify(a));
    }
  }
  function ambil() {
    if (ini() || st("pl-mula") && Date.now() - J("pl-mula", {}).t < 6e5) return;
    let a = null;
    try {
      a = JSON.parse(APK ? N.akaunQuran ? N.akaunQuran() : "null" : st("awan"));
    } catch (e) {
    }
    if (a && a.uid && a.rt && st("pl-tutup") !== a.uid) {
      jwt = null;
      pakai({ uid: a.uid, e: a.e || "", rt: a.rt });
      segerak();
    }
  }
  function lepas(uid) {
    st("pl-tutup", uid);
    if (APK) N.akaun && N.akaun(JSON.stringify({ k: 1, uid, t: uid + Date.now() }));
    else if (J("awan", {}).uid === uid) buang("awan");
  }
  async function keluar() {
    const a = ini();
    if (!a) return;
    await segerak();
    buang("pl-awan");
    jwt = null;
    mod = "";
    lepas(a.uid);
    papar(true);
    bar(L("Sudah log keluar", "Signed out"), L("Tetapan masih ada dalam peranti ini dan dalam akaun tuan.", "Your settings are still on this device and in your account."));
  }
  async function padam() {
    const a = ini();
    if (!a) return;
    try {
      await kerja;
      const r = await minta(akar() + "/pengguna/" + a.uid, { method: "DELETE", headers: await kep() });
      if (!r.ok && r.st !== 404) throw Error(r.e);
      await hantarJ((AW.a || "https://identitytoolkit.googleapis.com") + "/v1/accounts:delete?key=" + AW.k, { idToken: jwt }).catch(() => {
      });
      buang("pl-awan");
      buang("pl-pemilik");
      jwt = null;
      mod = "";
      lepas(a.uid);
      papar(true);
      bar(L("Data akaun sudah dipadam", "Account data deleted"), L("Tetapan dalam peranti ini masih ada.", "The settings on this device are still here."));
    } catch (e) {
      bar(L("Belum berjaya dipadam", "Not deleted yet"), L("Semak internet dan cuba lagi.", "Check the internet and try again."));
    }
  }
  const keadaan = () => mod === "jalan" ? L("Sedang disegerakkan…", "Syncing…") : mod === "luar" ? L("Tiada internet. Akan disegerakkan kemudian.", "No internet. It will sync later.") : mod === "gagal" ? L("Belum dapat disegerakkan. Akan dicuba lagi.", "Could not sync yet. It will try again.") : siapT ? L("Sudah disegerakkan pada ", "Synced at ") + new Date(siapT).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }) : L("Akan disegerakkan.", "It will sync.");
  function papar(penuh) {
    const e = document.getElementById("aks");
    if (penuh || !!e !== !!ini()) H && H.lukis();
    else if (e) e.textContent = keadaan();
  }
  function tiket() {
    let t = "";
    if (APK) t = N.tiket ? N.tiket() : "";
    else {
      t = st("pl-tiket") || "";
      if (t) buang("pl-tiket");
    }
    if (t) terima(t);
  }
  function mula(h) {
    H = h;
    const a = J("pl-masa", null), v = h.nilai();
    if (a) {
      T = a.T || {};
      V = a.V || {};
      for (const k in v) if (!(k in V)) {
        V[k] = JSON.stringify(v[k]);
        T[k] = 0;
      }
    } else for (const k in v) {
      V[k] = JSON.stringify(v[k]);
      T[k] = V[k] === JSON.stringify(h.asal[k]) ? 0 : 1;
    }
    catat();
    kekal();
    tiket();
    ambil();
    if (ini()) {
      serah();
      segerak();
    }
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) return;
      tiket();
      ambil();
      if (Date.now() - akhir > 6e5) segerak();
    });
    addEventListener("online", () => segerak());
    setInterval(() => {
      if (!document.hidden) segerak();
    }, 9e5);
  }
  return { mula, catat, masuk: () => masuk().catch(() => gagal()), keluar, padam, segerak, tiket, ambil, ini, keadaan, tamat: () => mod === "tamat" };
})();
