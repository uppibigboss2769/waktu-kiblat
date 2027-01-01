var _a;
{
  let gunaNilai2 = function(G) {
    const p = G.tempat;
    if (p) {
      if (p.auto) {
        if (!S.auto) {
          S.auto = true;
          if (S.siap) minta2();
        }
      } else if (p.lok && isFinite(p.lok.la) && isFinite(p.lok.lo) && p.lok.n && p.lok.k) {
        try {
          new Intl.DateTimeFormat("en", { timeZone: p.lok.tz });
          S.auto = false;
          S.lok = p.lok;
        } catch {
        }
      }
    }
    if (REKA.some((x) => x[0] === G.reka)) S.reka = G.reka;
    for (const [k, sah] of [["mod", (v) => CARA.includes(v)], ["awal", (v) => v >= 0 && v <= 120]]) if (Array.isArray(G[k])) SOLAT.forEach((n, i) => {
      if (sah(G[k][i])) S[k][n] = G[k][i];
    });
    if ("ubah" in G) {
      if (!G.ubah) S.ubah = {};
      else if (G.ubah.k === S.lok.k && G.ubah.u) S.ubah = Object.fromEntries(SOLAT.filter((n) => Math.abs(G.ubah.u[n]) <= 30).map((n) => [n, G.ubah.u[n]]));
    }
    if (G.asar === 1 || G.asar === 2) S.asar = G.asar;
    if (G.azan) {
      for (const k of ["biasa", "subuh"]) if (/^[a-z]{2,8}$/.test(G.azan[k] || "")) {
        S.az[k] = G.azan[k];
        NAT == null ? void 0 : NAT.set(k === "subuh" ? "azanSubuh" : "azanBiasa", S.az[k]);
      }
    }
    if ("paksa" in G) {
      S.paksa = !!G.paksa;
      NAT == null ? void 0 : NAT.set("paksa", S.paksa ? "1" : "0");
    }
    if (G.kuat >= 0 && G.kuat <= 1) {
      S.kuat = G.kuat;
      NAT == null ? void 0 : NAT.set("kuat", "" + S.kuat);
    }
    if (G.bhs === "ms" || G.bhs === "en") {
      S.bhs = BHS = G.bhs;
      NAT == null ? void 0 : NAT.set("bahasa", BHS);
      hantarLepas = "";
    }
    if ("kel" in G) S.kel = !!G.kel;
    if ("langsung" in G) S.langsung = !!G.langsung;
    simpan();
    lukis2(1);
    jadualKemudian();
  }, bahagian2 = function(t, tz) {
    const f = fm[tz] || (fm[tz] = new Intl.DateTimeFormat("en-GB", { timeZone: tz, year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric", hourCycle: "h23" }));
    const o = {};
    for (const p of f.formatToParts(t)) o[p.type] = +p.value;
    return o;
  }, kini2 = function() {
    return sim == null ? Date.now() : sim;
  }, dalam2 = function(x, y, R) {
    let c = false;
    for (let i = 0, j = R.length - 2; i < R.length; j = i, i += 2) if (R[i + 1] > y !== R[j + 1] > y && x < (R[j] - R[i]) * (y - R[i + 1]) / (R[j + 1] - R[i + 1]) + R[i]) c = !c;
    return c;
  }, daerah2 = function(la, lo) {
    const x = lo * 1e3, y = la * 1e3;
    for (const [z, n, R] of ZP) for (const r of R) if (dalam2(x, y, r)) return [z, n];
    return null;
  }, zon2 = function(la, lo) {
    const q = daerah2(la, lo);
    if (q) return q[0];
    let b = [9, ""];
    for (const z in JK.z) {
      const d = Math.hypot(JK.z[z][0] - la, JK.z[z][1] - lo);
      if (d < b[0]) b = [d, z];
    }
    return b[1];
  }, sumber2 = function() {
    const L = S.lok;
    if (L.k === "MY") {
      const z = L.z || (L.z = zon2(L.la, L.lo));
      return { z, K: KAEDAH.MY };
    }
    return { K: KAEDAH[L.k] || KAEDAH.XX, lalai: !KAEDAH[L.k] };
  }, hari2 = function(y, m, d) {
    const L = S.lok, s = sumber2(), K2 = { ...s.K, asar: S.asar };
    let h, rasmi = false;
    if (s.z) {
      const Z = JK.z[s.z], i = (Date.UTC(y, m - 1, d) - M0) / 864e5;
      if (i >= 0 && i < Z[4].length / 6) {
        h = kira(y, m, d, Z[0], Z[1], JK.k, {});
        SOLAT.forEach((n, j) => h[n] += (Z[4].charCodeAt(i * 6 + j) - 78) * Mn);
        if (S.asar === 2) h.asar = kira(y, m, d, Z[0], Z[1], K2, {}).asar;
        for (const n of SOLAT) h[n] += (S.ubah[n] || 0) * Mn;
        rasmi = true;
      } else h = kira(y, m, d, Z[0], Z[1], K2, { ubah: S.ubah });
    } else h = kira(y, m, d, L.la, L.lo, K2, { ubah: S.ubah, ramadan: hijri2(y, m, d)[1] === 9 });
    h.rasmi = rasmi;
    return h;
  }, hijri2 = function(y, m, d) {
    const i = (Date.UTC(y, m - 1, d) - M0) / 864e5;
    if (S.lok.k === "MY" && i >= 0 && i < 396) {
      let r;
      for (const h of JK.hijri) if (h[0] <= i) r = h;
      return [r[1], r[2], r[3] + i - r[0]];
    }
    const p = {};
    for (const q of new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", { year: "numeric", month: "numeric", day: "numeric", timeZone: "UTC" }).formatToParts(Date.UTC(y, m - 1, d))) p[q.type] = parseInt(q.value);
    return [p.year, p.month, p.day];
  }, hitung2 = function() {
    const t = kini2(), tz = S.lok.tz, b = bahagian2(t, tz), e = new Date(Date.UTC(b.year, b.month - 1, b.day + 1)), k = new Date(Date.UTC(b.year, b.month - 1, b.day - 1)), h = hari2(b.year, b.month, b.day), E = hari2(e.getUTCFullYear(), e.getUTCMonth() + 1, e.getUTCDate()), Q = hari2(k.getUTCFullYear(), k.getUTCMonth() + 1, k.getUTCDate());
    let i = -1;
    SOLAT.forEach((n, j) => {
      if (h[n] <= t) i = j;
    });
    const nx = i < 5 ? [SOLAT[i + 1], h[SOLAT[i + 1]]] : ["subuh", E.subuh], kn = i < 0 ? ["isyak", Q.isyak] : [SOLAT[i], h[SOLAT[i]]], hj = hijri2(b.year, b.month, b.day);
    const tn = Date.UTC(b.year, b.month - 1, b.day) - ofs(h.zuhur, tz);
    return { t, b, h, i, nx, kn, tn, maju: (t - kn[1]) / (nx[1] - kn[1]), tarikh: HARI[new Date(Date.UTC(b.year, b.month - 1, b.day)).getUTCDay()] + ", " + b.day + " " + BULAN[b.month - 1], hij: hj[2] + " " + HIJ[hj[1] - 1] + " " + hj[0] };
  }, negara2 = function(la, lo) {
    const x = lo * 200, y = la * 200;
    for (const [k, R, B] of NG_) {
      if (x < B[0] || x > B[2] || y < B[1] || y > B[3]) continue;
      let c = false;
      for (const r of R) if (dalam2(x, y, r)) c = !c;
      if (c) return k;
    }
    return null;
  }, kenal2 = function(la, lo) {
    const c = Math.cos(la * Math.PI / 180), jr = (b2) => {
      let d = Math.abs(b2[3] - lo);
      if (d > 180) d = 360 - d;
      return Math.hypot(b2[2] - la, d * c) * 111.2;
    };
    let q = daerah2(la, lo), k = q ? "MY" : negara2(la, lo), dk = null, dn = [];
    for (const b2 of BD.b) {
      const d = jr(b2);
      if (!dk || d < dk[0]) dk = [d, b2];
      if (k && b2[1] === k) {
        dn.push([d, b2]);
        if (dn.length > 400) {
          dn.sort((a, b3) => a[0] - b3[0]);
          dn.length = 5;
        }
      }
    }
    dn.sort((a, b2) => a[0] - b2[0]);
    if (k === "MY" && !q) {
    }
    if (!k) k = dk[1][1];
    const n = dn[0] || dk, b = n[1];
    let tz = BD.tz[b[4]];
    const tt = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (dn.slice(0, 3).some((z) => BD.tz[z[1][4]] === tt)) tz = tt;
    let nama = q ? n[0] < 8 ? b[0] : q[1] : n[0] < 60 ? b[0] : "~ " + b[0];
    if (n[0] > 400) nama = la.toFixed(2) + ", " + lo.toFixed(2);
    const L = { n: nama, k, la: +la.toFixed(4), lo: +lo.toFixed(4), tz };
    if (q) L.z = q[0];
    return L;
  }, pindah2 = function(la, lo) {
    const L = S.lok, z0 = sumber2().z || "", N = kenal2(la, lo);
    N.auto = 1;
    const neg = N.k !== L.k;
    S.lok = N;
    if (neg) S.ubah = {};
    const z = sumber2().z || "";
    return { neg, zon: z !== z0, nama: N.n !== L.n, z, dulu: !!L.auto };
  }, ambilLatar2 = function() {
    if (!S.auto || !(NAT == null ? void 0 : NAT.lokLatar)) return;
    try {
      const o = JSON.parse(NAT.lokLatar() || "null");
      if (o && o.t > S.lt && o.lok && isFinite(o.lok.la)) {
        S.lok = o.lok;
        S.ubah = o.ubah || {};
        S.lt = o.t;
        simpan();
      }
    } catch {
    }
  }, skBulan2 = function() {
    const b = H.b, R = [];
    for (let i = 0; i < 31; i++) {
      const d = new Date(Date.UTC(b.year, b.month - 1, b.day + i)), h = hari2(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate());
      R.push(`<tr class="${i ? "" : "k"}"><th>${d.getUTCDate()} ${BULAN[d.getUTCMonth()].slice(0, 3)}</th>${SOLAT.map((n) => `<td>${jam(h[n])}</td>`).join("")}</tr>`);
    }
    return `<div class="lap"><h2>Jadual 31 hari</h2><p class="kcl">${esc(S.lok.n)} · ${esc(lencana())}</p><table><thead><tr><th>Tarikh</th>${SOLAT.map((n) => `<th>${NAMA[n]}</th>`).join("")}</tr></thead><tbody>${R.join("")}</tbody></table></div>`;
  }, bulatan2 = function(la1, lo1, la2, lo2) {
    const v = (a, o) => [Math.cos(a * R3) * Math.cos(o * R3), Math.cos(a * R3) * Math.sin(o * R3), Math.sin(a * R3)], p = v(la1, lo1), q = v(la2, lo2), w = Math.acos(Math.min(1, p[0] * q[0] + p[1] * q[1] + p[2] * q[2])) || 1e-9, R = [];
    for (let i = 0; i <= 60; i++) {
      const a = Math.sin((1 - i / 60) * w) / Math.sin(w), b = Math.sin(i / 60 * w) / Math.sin(w), z = p.map((c, k) => a * c + b * q[k]);
      let lo = Math.atan2(z[1], z[0]) / R3;
      const la = Math.atan2(z[2], Math.hypot(z[0], z[1])) / R3;
      if (R.length) {
        while (lo - R[R.length - 1][0] > 180) lo -= 360;
        while (lo - R[R.length - 1][0] < -180) lo += 360;
      }
      R.push([lo, la]);
    }
    return R;
  }, petaDunia2 = function(L) {
    const G = bulatan2(L.la, L.lo, 21.4225, 39.8262), xs = G.map((p) => p[0]), ys = G.map((p) => -p[1]);
    let x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), w = Math.max(x1 - x0, 16) * 1.32, h = Math.max(y1 - y0, 12) * 1.5;
    if (w / h < 1.4) w = h * 1.4;
    else h = w / 1.4;
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, s = w / 350, B = [cx - w / 2, cy - h / 2, w, h];
    const t = [-3600, 0, 3600].map((o) => DN.map((r) => {
      let d = "";
      for (let i = 0; i < r.length; i += 2) d += (i ? "L" : "M") + (r[i] + o) / 10 + " " + -r[i + 1] / 10;
      return d + "z";
    }).join("")).join("");
    const [a, b] = [G[0], G[60]];
    return `<svg class="pt" viewBox="${B.map((v) => v.toFixed(2)).join(" ")}"><path d="${t}" class="dt" stroke-width="${s}"/><path d="${G.map((p, i) => (i ? "L" : "M") + p[0].toFixed(2) + " " + (-p[1]).toFixed(2)).join("")}" class="gr" stroke-width="${4 * s}"/><circle cx="${a[0]}" cy="${-a[1]}" r="${7 * s}" class="ti"/><g transform="translate(${b[0]} ${-b[1]}) scale(${s * 1.15})"><circle r="20" class="kb"/>${kaabah}</g><text x="${a[0]}" y="${-a[1] + 24 * s}" font-size="${15 * s}" class="np" data-n>${esc(L.n)}</text></svg>`;
  }, keadaan2 = function() {
    const L = S.lok, q = kiblat(L.la, L.lo), t = kini2(), m = posisi(t, L.la, L.lo), b = bulan(t, L.la, L.lo), dk = deklinasi(L.la, L.lo, 2025 + (t - Date.UTC(2025, 0, 1)) / 315576e5, 0);
    return { q, m, b, dk, siang: m.alt > 3 && m.alt < 82, bl: b.alt > 5 && b.alt < 80 && b.terang > 0.08 && m.alt < 2 };
  }, skKiblat2 = function() {
    const L = S.lok;
    K = keadaan2();
    const { q, m, b, dk, siang, bl } = K, sk = saatKiblat(kini2(), L.la, L.lo), net = adaNet(), jarum = (a, c) => `<g transform="rotate(${a})">${c}</g>`, lg = kmod === "matahari" ? siang && m : kmod === "bulan" ? bl && b : null;
    const syor = siang ? "matahari" : net ? "peta" : bl ? "bulan" : "kompas", NM = { kompas: "Kompas", peta: "Peta", matahari: "Matahari", bulan: "Bulan" };
    const dail = `<div class="dail" id="dail"><svg viewBox="-150 -150 300 300"><path d="M0-146l9 15h-18z" class="tuju"/><g id="pus">${[...Array(72)].map((_, i) => `<path d="M0-${i % 6 ? 120 : 122}V-${i % 6 ? 113 : 106}" transform="rotate(${i * 5})" class="sk${i % 18 ? "" : " u"}"/>`).join("")}${["U", "T", "S", "B"].map((x, i) => jarum(i * 90, `<text y="-86" class="mt">${x}</text>`)).join("")}
 ${lg ? jarum(lg.az, `<g transform="translate(0 -100)">${kmod === "bulan" ? '<circle r="12" fill="#1b2747"/><path d="M4-8a8.5 8.5 0 1 0 4 12a7 7 0 0 1-4-12z" fill="#ffe9ad"/>' : '<circle r="9" class="mh"/>' + [...Array(8)].map((_, i) => `<path d="M0-12V-16" transform="rotate(${i * 45})" class="ms"/>`).join("")}</g>`) : ""}
 ${jarum(q.az, `<path d="M0-72L8 0H-8z" class="jq"/><path d="M0 40L5 0H-5z" class="jb"/><g transform="translate(0 -84)"><circle r="21" class="kb"/><g id="kbh">${kaabah}</g></g>`)}</g><circle r="7" class="ps"/></svg></div><p class="hasil" aria-live="polite"><b id="hs1"></b><span>Kiblat ${q.az.toFixed(1)}° dari utara benar</span></p>`;
    const ck = (n, o) => `<div class="kad"><p>1. Letak telefon mendatar dan halakan bahagian atasnya ke arah ${n}.<br>2. Tekan butang di bawah.<br>3. Pusing badan sehingga Kaabah berada di atas.</p><button class="utama" data-a="hala">${lang0 === kmod ? "Ulang: saya menghala " + n : "Saya sudah menghala " + n}</button><p class="kcl">${n === "matahari" ? "Jangan pandang matahari terus; guna bayang telefon atau tiang. " : ""}Kaedah ini tidak terganggu oleh besi atau magnet. Ulang selepas beberapa minit.</p></div>`;
    const isi = {
      kompas: () => dail + `<div class="kad"><p id="kst"></p><p class="kcl">Pembetulan utara magnet di sini ${dk >= 0 ? "+" : ""}${dk.toFixed(2)}° (WMM2025). Untuk ketepatan terbaik, sahkan dengan Matahari, Bulan atau Peta.</p></div>`,
      matahari: () => siang ? (lang0 === kmod ? dail : "") + ck("matahari", m) + (lang0 === kmod ? "" : dail) : '<div class="kad"><p><b>Matahari tidak sesuai digunakan sekarang.</b> Pilih Bulan, Kompas atau Peta.</p></div>',
      bulan: () => bl ? (lang0 === kmod ? dail : "") + ck("bulan", b) + (lang0 === kmod ? "" : dail) : `<div class="kad"><p><b>Bulan tidak sesuai digunakan sekarang.</b> ${b.alt <= 5 ? "Bulan berada di bawah atau terlalu dekat dengan ufuk." : m.alt >= 2 ? "Hari masih siang; guna Matahari." : "Bulan terlalu nipis atau terlalu tinggi."}</p></div>`,
      peta: () => (net ? '<div id="lp"></div>' : petaDunia2(L)) + `<p class="hasil"><b>${net ? "Ikut garisan merah" : Math.round(q.jarak / 1e3).toLocaleString("ms-MY") + " km ke Kaabah"}</b><span>Kiblat ${q.az.toFixed(1)}° dari utara benar</span></p><div class="kad"><p>${net ? "Besarkan peta hingga nampak bangunan tuan, kemudian bandingkan garisan merah dengan dinding atau jalan. Cara ini tidak bergantung pada kompas." : "Tiada internet, jadi peta dalam telefon digunakan. Kompas, Matahari dan Bulan masih berfungsi sepenuhnya."}</p>${net ? `<a class="utama" href="https://www.google.com/maps/@${L.la},${L.lo},19z/data=!3m1!1e3">Buka imej satelit di Google Maps</a>` : ""}</div>`
    };
    return `<div class="lap"><h2>Arah kiblat</h2><p class="kcl">${esc(L.n)}, ${Math.round(q.jarak / 1e3).toLocaleString("ms-MY")} km dari Kaabah · ${net ? "Ada internet" : "Tiada internet, kiblat masih berfungsi"}</p>
 <div class="pil em" role="tablist">${Object.keys(NM).map((k) => `<button role="tab" data-k="${k}" aria-selected="${kmod === k}">${NM[k]}${k === syor ? "<small>Disyorkan</small>" : ""}</button>`).join("")}</div>${isi[kmod]()}
 <div class="kad"><b>Semakan tanpa kompas hari ini</b>${sk.length ? sk.slice(0, 2).map((x) => `<p>Pukul <b>${jam(x.t)} ${petang(x.t)}</b>, ${x.jenis === "matahari" ? "matahari berada tepat di arah kiblat" : "bayang tiang tegak menunjuk tepat ke kiblat"}.</p>`).join("") : "<p>Matahari tidak melintasi garisan kiblat pada ketinggian yang sesuai dalam 24 jam ini.</p>"}</div></div>`;
  }, dailGerak2 = function() {
    const p = $("#pus");
    if (!p || !K) return;
    if (kmod === "kompas") {
      if (sen.arah != null) hala = (sen.arah + K.dk + 360) % 360;
    } else if (sen.kg != null && sen.giro != null) hala = (sen.giro + sen.kg + 720) % 360;
    p.setAttribute("transform", `rotate(${-hala})`);
    $("#kbh").setAttribute("transform", `rotate(${hala - K.q.az})`);
    const bz = (K.q.az - hala + 540) % 360 - 180, sah = kmod === "kompas" ? sen.arah != null || !NAT : lang0 === kmod || !NAT, ok = sah && Math.abs(bz) <= 2;
    $("#dail").classList.toggle("ok", ok);
    const t = tr(!sah ? kmod === "kompas" ? "Menunggu kompas" : "Ikut langkah di atas" : ok ? "Tepat ke arah kiblat" : Math.abs(Math.round(bz)) + "° ke " + (bz > 0 ? "kanan" : "kiri"));
    const e = $("#hs1");
    if (e.textContent !== t) e.textContent = t;
    if (ok && !dahOk && NAT) NAT.getar(45);
    dahOk = ok;
    const s = $("#kst");
    if (s) {
      let [x, c] = teksKompas();
      x = tr(x);
      if (s.textContent !== x) {
        s.textContent = x;
        s.className = "st " + c;
      }
    }
  }, pasangPeta2 = function() {
    const e = $("#lp");
    if (!e || !window.L) return;
    const C = S.lok, P = [C.la, C.lo], G = bulatan2(C.la, C.lo, 21.4224779, 39.8251832).map((p) => [p[1], p[0]]), q = K.q.az * R3, dekat2 = [...Array(41)].map((_, i) => {
      const d = i * 50 / 111200;
      return [C.la + d * Math.cos(q), C.lo + d * Math.sin(q) / Math.cos(C.la * R3)];
    });
    LP = window.L.map(e, { zoomControl: true, attributionControl: true }).setView(P, 17);
    window.L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OpenStreetMap" }).addTo(LP).on("tileerror", () => {
      const n = $("#lpn");
      if (!n && $("#lp")) $("#lp").insertAdjacentHTML("afterend", '<p class="kcl" id="lpn">' + tr("Peta tidak dapat dimuatkan. Semak internet, atau guna kaedah lain.") + "</p>");
    });
    for (const [c, w] of [["#fff", 8], ["#d3261b", 4]]) {
      window.L.polyline(dekat2, { color: c, weight: w }).addTo(LP);
      window.L.polyline(G, { color: c, weight: w - 2 }).addTo(LP);
    }
    window.L.circleMarker(P, { radius: 8, color: "#fff", weight: 3, fillColor: "#1769e0", fillOpacity: 1 }).addTo(LP);
  }, skBeri2 = function() {
    const [n, p, b] = izin();
    return `<div class="lap"><h2>Azan dan peringatan</h2>${WEB ? `<div class="kad am" data-n><b>${L2("Peringatan semasa aplikasi ditutup", "Reminders while the app is closed")}</b><p>${L2("Versi Safari hanya boleh membunyikan azan semasa aplikasi terbuka. Masukkan waktu solat 60 hari ke dalam Kalendar supaya telefon mengingatkan tuan walaupun aplikasi ditutup dan tanpa internet.", "The Safari version can only sound the adhan while the app is open. Add 60 days of prayer times to Calendar so the phone reminds you even when the app is closed and offline.")}</p><button class="utama" data-a="ics">${L2("Masukkan ke Kalendar", "Add to Calendar")}</button></div>` : ""}
 ${n ? "" : `<div class="kad am"><b>Pemberitahuan belum dibenarkan</b><p>Tanpa kebenaran ini, azan dan peringatan tidak akan muncul.</p><button class="utama" data-z="notis">Benarkan</button></div>`}${p ? "" : `<div class="kad am"><b>Penggera tepat belum dibenarkan</b><p>Azan mungkin lewat beberapa minit.</p><button class="utama" data-z="penggera">Benarkan</button></div>`}
 ${SOLAT.map((n2) => `<div class="kad ws"><div class="ats"><b>${NAMA[n2]}</b><span>${jam(H.h[n2])} ${petang(H.h[n2])}</span></div>
 <div class="tri emp" role="group" aria-label="Cara pemberitahuan ${NAMA[n2]}">${CR.map(([m, t]) => `<button data-m="${n2},${m}" aria-pressed="${S.mod[n2] === m}" ${n2 === "syuruk" && m === "azan" ? "disabled" : ""}>${ik(m, 18)}${t}</button>`).join("")}</div>
 <div class="ats kc"><label for="w-${n2}">Ingatkan sebelum masuk waktu</label><select id="w-${n2}" data-w="${n2}">${[0, 5, 10, 15, 20, 30, 45, 60].map((v) => `<option value="${v}" ${S.awal[n2] === v ? "selected" : ""}>${v ? v + " minit" : "Tutup"}</option>`).join("")}</select></div></div>`).join("")}
 <div class="kad"><b>Suara azan</b>${[["biasa", "Zuhur, Asar, Maghrib, Isyak", [["asal", "Fouad Adan"], ["dua", "Masjid Aswan"]]], ["subuh", "Subuh", [["asal", "Fouad Adan"]]]].map(([j, t, o]) => `<p class="kcl">${t}</p><div class="tri">${o.map(([v, x]) => `<button data-v="${j},${v}" aria-pressed="${S.az[j] === v}">${x}</button>`).join("")}<button data-f="${j}" aria-pressed="${S.az[j] === "sendiri"}">${S.az[j] === "sendiri" ? "<span data-n>" + esc((S.nmf[j] || tr("Fail sendiri")).slice(0, 18)) + "</span>" : "Fail sendiri"}</button></div>`).join("")}
 <div class="ats kc"><label for="kuat">Kekuatan suara</label><input id="kuat" type="range" min="10" max="100" step="5" value="${S.kuat * 100}"></div>
 ${WEB ? "" : `<button class="nt" data-a="paksa" role="switch" aria-checked="${S.paksa}"><i></i><span><b>Berbunyi walaupun mod senyap</b>Jika ditutup, azan bertukar kepada getaran atau senyap mengikut telefon</span></button>`}
 <div class="tri dua"><button data-a="cuba">Dengar azan</button><button data-a="cubas">Dengar azan Subuh</button></div><button class="utama" data-a="henti">Berhenti</button></div>
 ${WEB ? "" : `<div class="kad"><b>Uji penggera</b><p>Tekan butang, kemudian kunci skrin telefon. Azan patut berbunyi selepas 30 saat walaupun tanpa internet.</p><button class="utama" data-a="uji">Uji dalam 30 saat</button>${b ? "" : `<p class="kcl">Sesetengah telefon menghentikan aplikasi untuk menjimatkan bateri. Jika azan lewat atau tidak berbunyi, tetapkan bateri aplikasi ini kepada "Tidak terhad".</p><button class="tpi" data-z="bateri">Buka tetapan bateri</button>`}</div>`}</div>`;
  }, hasilCari2 = function() {
    const q = nf(cari.trim());
    if (q.length < 2) return "";
    const R = [], a = [], b = [];
    for (const [z, n, r] of ZP) if (nf(n).includes(q)) {
      let sx = 0, sy = 0, c = 0;
      for (let i = 0; i < r[0].length; i += 2) {
        sx += r[0][i];
        sy += r[0][i + 1];
        c++;
      }
      R.push([n, "MY", sy / c / 1e3, sx / c / 1e3, "Asia/Kuala_Lumpur", z]);
    }
    for (const x of BD.b) {
      const n = nf(x[0]);
      if (n.startsWith(q)) a.push(x);
      else if (q.length > 3 && n.includes(q)) b.push(x);
      if (a.length > 25) break;
    }
    for (const x of a.concat(b)) if (!(x[1] === "MY" && R.some((r) => r[0] === x[0]))) R.push([x[0], x[1], x[2], x[3], BD.tz[x[4]]]);
    return R.slice(0, 16).map((r) => `<button class="hs" data-l='${esc(JSON.stringify(r))}'><b data-n>${esc(r[0])}</b><span data-n>${esc(r[1] === "MY" && r[5] ? tr("Malaysia, zon " + r[5]) : negaraN(r[1]))}</span></button>`).join("") || '<p class="kcl">Tiada padanan. Cuba nama bandar yang terdekat.</p>';
  }, skQuran2 = function() {
    const q = qKead();
    return `<div class="lap"><h2>Al-Quran</h2><div class="kad qk"><b>Mushaf Waqaf, Ibtida’ dan Tajwid</b><p>604 halaman dengan tanda waqaf berwarna, hukum tajwid setiap perkataan, bacaan Syeikh Mahmud Khalil al-Husari dan tafsir Nurul Ihsan.</p>
 ${q.siap ? `<button class="utama" data-a="qbuka">Buka al-Quran</button>` : q.kerja ? "" : `<button class="utama" data-a="qmuat">${q.ralat ? "Cuba lagi" : "Muat turun al-Quran (81 MB)"}</button>`}
 ${q.kerja ? `<div class="qb" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${q.pc}"><i style="width:${q.pc}%"></i></div>` : ""}
 <p class="kcl" id="qst" role="status">${q.kerja ? q.siap ? "Halaman lain sedang disimpan dalam telefon." : "Sedang menyediakan al-Quran. Ia boleh dibuka sebentar lagi." : q.ralat ? QR[q.ralat] || QR.rangkaian : WEB ? "Simpanan bacaan sama dengan aplikasi Mushaf Waqaf dalam pelayar ini." : q.siap ? q.pc >= 100 ? "Semua halaman sudah ada dalam telefon. Internet tidak diperlukan untuk membaca." : "Sebahagian halaman belum disimpan. Ia akan diambil apabila dibuka." : "Muat turun sekali sahaja. Selepas itu al-Quran boleh dibaca tanpa internet."}</p></div>
 ${q.v ? `<div class="kad"><p class="kcl"><span data-n>${L2("Versi al-Quran", "Quran version")} ${esc(q.v)}</span></p><p class="kcl">Al-Quran dikemas kini secara berasingan. Hanya bahagian yang berubah dimuat turun.</p></div>` : ""}</div>`;
  }, qPantau2 = function() {
    clearTimeout(qT);
    if (skrin !== "quran" || WEB) return;
    const q = qKead(), k = [q.siap, q.kerja, q.pc, q.ralat].join();
    if (k !== qPantau2.k) {
      qPantau2.k = k;
      lukis2(1);
    }
    if (q.kerja) qT = setTimeout(qPantau2, 700);
  }, skAduan2 = function() {
    var _a2, _b;
    const M = maklumat(), R = ((_a2 = window.Aduan) == null ? void 0 : _a2.semua()) || [], w = (t) => new Date(t).toLocaleDateString(BHS === "en" ? "en-GB" : "ms-MY", { day: "numeric", month: "short", year: "numeric" });
    const x = `<div class="lap" data-n>${atas(L2("Aduan dan cadangan", "Report a problem or suggestion"))}<div class="kad brg"><label class="lb" for="adk">${L2("Tentang apa?", "What is it about?")}</label><select id="adk"><option value="">${L2("Pilih satu", "Choose one")}</option>${ADK().map(([k, n]) => `<option value="${k}" ${adK === k ? "selected" : ""}>${n}</option>`).join("")}</select>
 <label class="lb" for="adx">${L2("Ceritakan masalahnya", "Describe the problem")}</label><textarea id="adx" rows="6" maxlength="1500" placeholder="${L2("Apa yang berlaku, di bahagian mana, dan apa yang sepatutnya berlaku", "What happened, where, and what should have happened")}">${esc(adX)}</textarea>
 <label class="lb" for="adc">${L2("Telefon atau e-mel (tidak wajib)", "Phone or email (optional)")}</label><input id="adc" type="text" maxlength="80" autocomplete="off" autocapitalize="off" value="${esc(adC)}">
 <p class="kcl">${L2("Dihantar bersama: versi", "Sent with it: version")} ${esc(M.v)} ${esc(M.a)}, ${esc(M.p)}. ${L2("Aduan disulitkan; hanya pembangun dapat membacanya. Jangan tulis kata laluan, PIN atau kod OTP.", "Your message is encrypted; only the developer can read it. Do not write any password, PIN or OTP code.")}</p>
 <button class="utama" data-a="adh">${L2("Hantar", "Send")}</button><p class="st" id="ads" role="status" ${adS ? "" : "hidden"}>${esc(adS)}</p></div>
 ${R.length ? `<h3>${L2("Aduan tuan", "Your reports")}</h3>${R.map((a) => `<div class="kad adu"><b>${esc((ADK().find((k) => k[0] === a.d.k) || [0, a.d.k])[1])}</b><p class="kcl">${w(a.t)} · ${a.s > 1 ? L2("Selesai", "Resolved") : a.b ? L2("Sudah dijawab", "Answered") : a.s ? L2("Sudah diterima", "Received") : a.h ? L2("Dihantar, menunggu pembangun menerimanya", "Sent, waiting for the developer to receive it") : L2("Belum dihantar. Akan dihantar apabila ada internet.", "Not sent yet. It will go when there is internet.")}</p><p>${esc(a.d.x)}</p>${a.b ? `<p class="jwb"><b>${L2("Jawapan", "Reply")}</b>${esc(a.b)}</p>` : ""}<button class="tpi" data-a="adb" data-i="${a.i}">${L2("Buang daripada senarai", "Remove from the list")}</button></div>`).join("")}` : ""}</div>`;
    (_b = window.Aduan) == null ? void 0 : _b.dibaca();
    return x;
  }, skTetap2 = function() {
    var _a2;
    const s = sumber2(), k = s.K, r = H.h.rasmi;
    const tp = r ? ["Jadual rasmi", "Waktu diambil daripada jadual JAKIM yang disimpan dalam telefon hingga 31 Disember 2027."] : s.z ? ["Kiraan mengikut kaedah JAKIM", "Tarikh ini di luar jadual yang disimpan. Kiraan dalam ±1 minit bagi Kuala Lumpur dalam ujian 2027."] : k.tahap === "uji" ? ["Kaedah rasmi, sudah diuji", "Dibandingkan dengan jadual rasmi: " + k.u + "."] : s.lalai ? ["Kaedah umum", "Belum ada jadual atau kaedah khusus majlis agama negara ini. Sila banding dengan masjid setempat."] : ["Kaedah diterbitkan", "Belum dibandingkan dengan jadual rasmi. Sila banding dengan masjid setempat."];
    const nt = H.h.nota.length ? "<p>Latitud tinggi: syafak tidak hilang sepenuhnya pada tarikh ini, jadi had bahagian malam digunakan. Sila rujuk masjid setempat.</p>" : "";
    const oz = ofs(kini2(), S.lok.tz) !== -new Date(kini2()).getTimezoneOffset() * Mn ? "<p>Zon masa telefon berbeza daripada lokasi ini. Waktu di atas ialah waktu tempatan lokasi ini; azan tetap berbunyi pada saat yang betul.</p>" : "";
    return `<div class="lap"><h2>Tetapan</h2>${kadAkaun()}<button class="kad pgi" data-s="beri">${ik("beri", 26)}<span><b>Azan dan peringatan</b><i>Bunyi, kekuatan dan peringatan awal bagi setiap waktu</i></span><em>›</em></button><div class="kad"><b>Bahasa</b><div class="tri dua"><button data-g="ms" aria-pressed="${BHS === "ms"}">Melayu</button><button data-g="en" aria-pressed="${BHS === "en"}">English</button></div></div><div class="kad"><b data-n>${esc(S.lok.n)}</b><p class="kcl" data-n>${esc(negaraN(S.lok.k))} · ${S.lok.la.toFixed(3)}, ${S.lok.lo.toFixed(3)}</p>
 <button class="nt" data-a="auto" role="switch" aria-checked="${S.auto}"><i></i><span><b>Ikut lokasi saya</b>GPS berfungsi tanpa internet. Waktu dan kiblat dikira dalam telefon.</span></button>${GT[gps] ? `<p class="st">${GT[gps]}</p>` : ""}${gps === "mati" ? '<button class="tpi" data-z="gps">Buka tetapan lokasi</button>' : ""}${S.auto ? `<div data-n>${!(NAT == null ? void 0 : NAT.latar) ? WEB ? `<p class="kcl">${L2("Zon dan waktu bertukar sendiri selagi aplikasi terbuka, dan sebaik aplikasi dibuka semula. iPhone tidak membenarkannya ketika aplikasi ditutup.", "Zone and times change by themselves while the app is open, and as soon as you reopen it. iPhone does not allow this while the app is closed.")}</p>` : "" : NAT.latar() === "1" ? `<p class="kcl">${L2("Zon, azan dan widget bertukar sendiri mengikut perjalanan tuan, walaupun aplikasi ditutup.", "Zone, adhan and widget follow your journey by themselves, even while the app is closed.")}</p>` : NAT.latar() === "0" ? `<p class="st">${L2("Sekarang, lokasi hanya dikemas kini semasa aplikasi terbuka. Pilih «Benarkan sepanjang masa» supaya azan dan widget turut bertukar ketika aplikasi ditutup.", "Location now updates only while the app is open. Choose “Allow all the time” so the adhan and widget also change while the app is closed.")}</p><button class="tpi" data-z="latar">${L2("Hidupkan ketika aplikasi ditutup", "Turn on while the app is closed")}</button>` : ""}</div>` : ""}<button class="tpi" data-a="segar" data-n>${L2("Segarkan sekarang", "Refresh now")}</button>
 <label class="lb" for="cr">Atau cari bandar</label><input id="cr" type="search" autocomplete="off" placeholder="Nama bandar atau daerah" value="${esc(cari)}"><div id="hs">${hasilCari2()}</div></div>
 <div class="kad"><b>Sumber waktu: ${tp[0]}</b><p>${esc(k.p)}${s.z ? ", zon " + s.z + " (" + esc(JK.z[s.z][3]) + ")" : ""}.</p><p>${tp[1]} Internet tidak diperlukan.</p>${nt}${oz}</div>
 <div class="kad"><b>Reka bentuk</b><div class="rk">${REKA.map(([k2, n]) => `<button data-r="${k2}" aria-pressed="${S.reka === k2}"><img src="${k2}-k.webp" alt=""><span>${n}</span></button>`).join("")}</div></div>
 <div class="kad"><b>Waktu Asar</b><div class="tri dua"><button data-h="1" aria-pressed="${S.asar === 1}">Bayang 1 kali (Syafi‘i, Maliki, Hanbali)</button><button data-h="2" aria-pressed="${S.asar === 2}">Bayang 2 kali (Hanafi)</button></div></div>
 <div class="kad"><b>Pelarasan manual</b>${SOLAT.map((n) => `<div class="ats kc"><span>${NAMA[n]}</span><span class="tb"><button data-u="${n},-1" aria-label="Kurang satu minit ${NAMA[n]}">−</button><output>${(S.ubah[n] || 0) > 0 ? "+" : ""}${S.ubah[n] || 0} min</output><button data-u="${n},1" aria-label="Tambah satu minit ${NAMA[n]}">+</button></span></div>`).join("")}</div>
 <div class="kad"><b>${JENAMA(VERSI.v)}</b><p class="kcl"><span data-n>${L2("Panduan harian seorang Muslim", "A daily guide for every Muslim")}</span></p><button class="nt" data-a="kels" role="switch" aria-checked="${S.kel !== false}"><i></i><span data-n><b>${L2("Tunjukkan kelebihan aplikasi", "Show what the app offers")}</b>${L2("Setiap kali aplikasi dibuka", "Every time the app opens")}</span></button><button class="tpi" data-a="kel" data-n>${L2("Lihat kelebihan sekarang", "See it now")}</button><button class="utama" data-a="versi">Semak versi baharu</button><p class="kcl" id="vst" data-n aria-live="polite"></p>${WEB || !(NAT == null ? void 0 : NAT.semakan) ? "" : izin()[0] ? `<p class="kcl" id="smk">${L2("Pemberitahuan versi baharu: hidup.", "New version alerts: on.")}${+NAT.semakan() ? " " + L2("Semakan terakhir: ", "Last check: ") + (/* @__PURE__ */ new Date(+NAT.semakan())).toLocaleString(BHS === "en" ? "en-GB" : "ms-MY", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }) + "." : ""}</p>` : `<p class="kcl" id="smk">${L2("Pemberitahuan dimatikan. Tuan tidak akan diberitahu tentang versi baharu atau azan.", "Notifications are off. You will not be told about new versions or the adhan.")}</p><button class="tpi" data-z="notis">${L2("Hidupkan pemberitahuan", "Turn on notifications")}</button>`}<button class="tpi" id="vno" data-a="vnotis" hidden>Beritahu saya tentang versi baharu</button></div>${baris("widget", "widget", "Widget", L2("Waktu solat terus pada skrin utama telefon", "Prayer times right on your home screen"))}${baris("aduan", "aduan", L2("Aduan dan cadangan", "Report a problem or suggestion"), ((_a2 = window.Aduan) == null ? void 0 : _a2.baru()) ? L2("Ada jawapan baharu", "You have a new reply") : L2("Beritahu kami jika ada masalah pada aplikasi", "Tell us if something is not working"))}${baris("tentang", "info", L2("Tentang aplikasi", "About this app"), L2("Kegunaan, versi dan pembangun", "What it does, version and developer"))}${baris("hakcipta", "hak", L2("Hak cipta", "Copyright"), "© 2026 Muslim Torch (Pelita Muslim)")}${baris("privasi", "sulit", L2("Privasi", "Privacy"), L2("Data yang disimpan dan dihantar", "What is stored and sent"))}</div>`;
  }, jarakM2 = function(a, b, c, d) {
    const x = Math.sin((c - a) * R3 / 2), y = Math.sin((d - b) * R3 / 2);
    return 127420176e-1 * Math.asin(Math.min(1, Math.sqrt(x * x + Math.cos(a * R3) * Math.cos(c * R3) * y * y)));
  }, arahKe2 = function(a, b, c, d) {
    const l = (d - b) * R3;
    return (Math.atan2(Math.sin(l) * Math.cos(c * R3), Math.cos(a * R3) * Math.sin(c * R3) - Math.sin(a * R3) * Math.cos(c * R3) * Math.cos(l)) / R3 + 360) % 360;
  }, tukarOSM2 = function(E) {
    const R = [];
    for (const e of E) {
      const c = e.center || e, g = e.tags || {}, n = (g.name || g["name:ms"] || g["name:en"] || "").slice(0, 70);
      if (c.lat == null || /^ahmad/.test(g.denomination || "") || /non.?halal|tidak halal|ahmadi+y+a/i.test(n)) continue;
      const mj = g.amenity === "place_of_worship" && g.religion === "muslim" || g.amenity === "prayer_room";
      if (!mj && (!n || g["diet:halal"] === "no")) continue;
      R.push([mj ? /surau|mushol|musol|musal|mescit/i.test(n) || g.amenity === "prayer_room" ? 1 : 0 : g.shop && !g.amenity ? 3 : 2, +c.lat.toFixed(5), +c.lon.toFixed(5), n]);
    }
    return R;
  }, stLangsung2 = function() {
    const [a, b] = titik(), k = kawasan(a, b), net = adaNet();
    if (tpSbk) return ["kuning", L2("Sedang mengesan tempat terkini di sekitar tuan…", "Detecting the latest places around you…")];
    if (k) return ["hijau", L2(`Dikesan secara langsung ${lepasMasa(k.t)}: ${k.R.length} tempat dalam ${k.r / 1e3} km.`, `Detected live ${lepasMasa(k.t)}: ${k.R.length} places within ${k.r / 1e3} km.`)];
    if (!net) return ["", L2("Tiada internet. Senarai simpanan digunakan; pengesanan bermula sendiri apabila ada internet.", "No internet. The stored list is used; detection starts by itself once online.")];
    if (S.langsung === false) return ["", L2("Pengesanan automatik ditutup. Senarai simpanan digunakan.", "Automatic detection is off. The stored list is used.")];
    return tpNet === "gagal" ? ["merah", L2("Pelayan peta sibuk. Aplikasi akan cuba semula sendiri. Senarai simpanan digunakan dahulu.", "The map servers are busy. The app will retry by itself. The stored list is used for now.")] : ["kuning", L2("Bersedia untuk mengesan…", "Ready to detect…")];
  }, brsTempat2 = function() {
    if (!tpH) return `<p class="st">${L2("Mencari dalam telefon…", "Searching on your phone…")}</p>`;
    if (!tpH.length) return `<div class="kad"><p><b>${L2("Tiada rekod dalam lingkungan 160 km.", "No record within 160 km.")}</b> ${L2("Ini tidak bermakna tiada langsung. Cuba kemas kini dari internet atau cari di Google Maps.", "That does not mean there is none. Try updating from the internet or search Google Maps.")}</p></div>`;
    const [la, lo] = titik(), J = JT(), M = MATA();
    return `<ul class="tp">${tpH.slice(0, tpHad).map(([j, p]) => {
      const z = arahKe2(la, lo, p[1], p[2]);
      return `<li><span class="ank" data-z="${z.toFixed(0)}"><svg viewBox="-12 -12 24 24" width="30" height="30" aria-hidden="true"><path d="M0-10 7 8 0 4-7 8z" fill="currentColor"/></svg></span><div><b dir="auto">${esc(p[3] || L2(p[0] % 4 === 1 ? "Surau (nama tidak direkodkan)" : "Masjid (nama tidak direkodkan)", p[0] % 4 === 1 ? "Prayer room (name not recorded)" : "Mosque (name not recorded)"))}</b><small>${J[p[0] % 4]} · ${jrk(j)} · ${M[Math.round(z / 45) % 8]}${p[4] ? " · <em>" + L2("langsung", "live") + "</em>" : ""}</small></div><a class="pg" href="https://www.google.com/maps/dir/?api=1&destination=${p[1].toFixed(5)},${p[2].toFixed(5)}">${L2("Pergi", "Go")}</a></li>`;
    }).join("")}</ul>${tpH.length > tpHad ? `<button class="tpi" data-a="lagi">${L2("Tunjukkan lagi", "Show more")}</button>` : ""}`;
  }, skTempat2 = function() {
    const [la, lo] = titik(), k = la.toFixed(3) + lo.toFixed(3) + tpK, net = adaNet(), mk = tpK !== "solat";
    if (k !== tpKunci) {
      tpKunci = k;
      tpH = null;
      dekat(la, lo, mk).then((h) => {
        if (tpKunci !== k) return;
        tpH = h;
        if (skrin === "tempat") lukis2(1);
      }).catch(() => {
        tpH = [];
        if (skrin === "tempat") lukis2(1);
      });
    }
    const cr = mk ? "halal food" : "masjid";
    return `<div class="lap" data-n><h2>${L2("Tempat berdekatan", "Nearby places")}</h2><p class="kcl">${S.auto && sen.pos ? L2("Dari kedudukan tuan sekarang", "From where you are now") : L2("Dari pusat ", "From the centre of ") + esc(S.lok.n)} · ${L2("berfungsi tanpa internet", "works without internet")}</p>
 <div class="pil" role="tablist"><button role="tab" data-t="solat" aria-selected="${!mk}">${L2("Masjid dan surau", "Mosques")}</button><button role="tab" data-t="halal" aria-selected="${mk}">${L2("Makanan halal", "Halal food")}</button></div>
 <p class="st ${stLangsung2()[0]}" aria-live="polite">${stLangsung2()[1]}</p>${net && (tpH == null ? void 0 : tpH.length) ? '<div id="tpp"></div>' : ""}${brsTempat2()}
 <div class="kad"><b>${L2("Pengesanan automatik", "Automatic detection")}</b><button class="nt" data-a="lgs" role="switch" aria-checked="${S.langsung !== false}"><i></i><span><b>${L2("Kesan tempat terkini sendiri", "Detect the latest places by itself")}</b>${L2("Apabila ada internet dan tuan berpindah tempat. Kedudukan anggaran (kira-kira 1 km) dihantar kepada OpenStreetMap.", "When online and you move. An approximate position (about 1 km) is sent to OpenStreetMap.")}</span></button>
 ${net ? `<button class="utama" data-a="tnet" ${tpSbk ? "disabled" : ""}>${tpSbk ? L2("Sedang mengesan…", "Detecting…") : L2("Kesan semula sekarang", "Detect again now")}</button><p class="kcl">${L2("Masih tidak jumpa? Tiada senarai di dunia yang lengkap.", "Still not listed? No list in the world is complete.")}</p><a class="utama" href="https://www.google.com/maps/search/${encodeURIComponent(cr)}/@${la.toFixed(4)},${lo.toFixed(4)},14z">${L2("Cari di Google Maps", "Search in Google Maps")}</a>` : ""}</div>
 ${mk ? `<div class="kad"><b>${L2("Tentang label halal", "About the halal label")}</b><p>${L2("Label ini datang daripada data terbuka dan orang ramai, <b>bukan pensijilan</b>. Semak logo halal yang diiktiraf atau tanya kedai sebelum makan. Di negara majoriti Islam, banyak kedai halal tidak ditanda sebagai halal dalam data.", "This label comes from open, public data and is <b>not a certification</b>. Check for a recognised halal logo or ask before eating. In Muslim-majority countries many halal shops are simply not tagged as halal in the data.")}</p><a class="tpi pusat" href="https://www.halal.gov.my/">${L2("Semak sijil halal JAKIM", "Check JAKIM halal certificates")}</a></div>` : `<p class="kcl">${L2("Sahkan waktu buka dan tempat solat wanita dengan pihak masjid. Kedudukan dalam data boleh tersasar.", "Confirm opening hours and the women's area with the mosque. Positions in the data may be off.")}</p>`}</div>`;
  }, pasangTempat2 = function() {
    const e = $("#tpp");
    if (!e || !window.L || !(tpH == null ? void 0 : tpH.length)) return;
    const [la, lo] = titik(), B = [[la, lo]];
    tpLP = window.L.map(e, { zoomControl: true });
    window.L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OpenStreetMap" }).addTo(tpLP);
    for (const [, p] of tpH.slice(0, Math.max(tpHad, 60))) window.L.circleMarker([p[1], p[2]], { radius: 8, color: "#fff", weight: 2, fillColor: p[0] % 4 < 2 ? "#0b7a4b" : "#c3551c", fillOpacity: 1 }).bindPopup("<b>" + esc(p[3] || JT()[p[0] % 4]) + "</b>").addTo(tpLP);
    for (const [, p] of tpH.slice(0, 8)) B.push([p[1], p[2]]);
    window.L.circleMarker([la, lo], { radius: 9, color: "#fff", weight: 3, fillColor: "#1769e0", fillOpacity: 1 }).addTo(tpLP);
    tpLP.fitBounds(B, { padding: [24, 24], maxZoom: 17 });
  }, anakPanah2 = function() {
    const [la, lo] = titik(), h = sen.arah == null ? 0 : (sen.arah + deklinasi(la, lo, 2027, 0) + 360) % 360;
    A.querySelectorAll(".ank").forEach((e) => e.style.transform = `rotate(${e.dataset.z - h}deg)`);
  }, jawabSC2 = function() {
    const [a, b, c] = SC;
    if (a === 0) return ["merah", L2("Tidak boleh. Jarak belum mencukupi 2 marhalah.", "Not allowed. The distance is short of 2 marhalah.")];
    if (b === 0) return ["kuning", L2("Belum boleh. Tunggu sehingga melepasi kawasan tempat tinggal.", "Not yet. Wait until you have left the area where you live.")];
    if (c === 2) return ["merah", L2("Solat penuh di destinasi itu, sejak tiba. Dalam perjalanan pergi dan balik masih boleh.", "Pray in full there, from arrival. The way there and back is still allowed.")];
    if (SC.includes(null)) return ["", L2("Jawab tiga soalan di atas.", "Answer the three questions above.")];
    return a === 1 ? ["kuning", L2("Ikut keputusan mufti negeri tuan bagi jarak 81 hingga 90 km. Pejabat Mufti Wilayah Persekutuan memakai 81 km.", "For 81 to 90 km follow your state mufti. The Federal Territories Mufti uses 81 km.")] : ["hijau", L2("Boleh jamak dan qasar, jika perjalanan itu harus (bukan maksiat) dan syarat lain dipenuhi.", "You may join and shorten, if the journey is permissible (not sinful) and the other conditions are met.")];
  }, muatFA2 = function() {
    if (FA || FAg) return;
    FAg = 1;
    const e = document.createElement("script");
    e.src = "fardu.js";
    e.onload = () => {
      FA = window.FARDU || [];
      FAg = 0;
      IDX = null;
      if (skrin === "panduan") lukis2(1);
    };
    e.onerror = () => {
      FAg = 0;
      e.remove();
      if (skrin === "panduan") lukis2(1);
    };
    document.head.append(e);
  }, semuaKad2 = function() {
    if (IDX) return IDX;
    const R = [];
    for (const b of FA || []) for (const k of b.k) R.push({ k, b, qa: /^sj/.test(b.id) });
    for (const b of PD) for (const k of b.k) R.push({ k, b: { id: b.id, b: "musafir", t: b.t }, qa: !!b.s });
    for (const r of R) {
      const k = r.k, B = (x) => x ? x.join(" ") : "";
      r.J = bersih(B(k.j));
      r.W = bersih((k.w || "") + " " + B(r.b.t));
      r.B = bersih(B(r.b.t));
      r.T = bersih(["i", "h", "s", "p", "q", "m", "c"].map((z) => buang(B(k[z]))).join(" "));
    }
    return IDX = R;
  }, cariKad2 = function(teks) {
    let q = bersih(teks);
    for (const [a, b] of FRASA) q = q.replace(" " + a + " ", " " + b + " ");
    q = q.trim();
    if (q.length < 2) return null;
    let W = q.split(" ").map(akar), w = W.filter((x) => !HENTI.has(x) && x.length > 1);
    if (!w.length) w = W.filter((x) => x.length > 1);
    if (!w.length) return null;
    const X = semuaKad2();
    const kembang = (x) => {
      const R2 = /* @__PURE__ */ new Set([x]);
      for (const g of SAMA) if (g.some((y) => y === x || x.length > 4 && y.startsWith(x))) g.forEach((y) => R2.add(y));
      return [...R2];
    };
    const nilai = (G) => {
      const R2 = [];
      for (const r of X) {
        let n = 0, m = 0;
        for (const g of G) {
          let c = 0;
          for (const y of g) c = Math.max(c, ada(r.J, y) ? 8 : ada(r.W, y) ? 5 : ada(r.T, y) ? 1 : 0);
          if (c) m++;
          n += c + (c > 7 && g.some((y) => ada(r.B, y)) ? 2 : 0);
        }
        if (m) R2.push([m, n + (r.J.includes(" " + q + " ") ? 6 : 0) + (r.qa ? 0.5 : 0), r]);
      }
      return R2;
    };
    let R = nilai([...new Set(w)].map(kembang));
    let betul = "";
    if (!R.length) {
      if (!KATA) {
        KATA = /* @__PURE__ */ new Set();
        for (const r of X) for (const y of (r.J + r.W).split(" ")) if (y.length > 3) KATA.add(y);
        for (const y of SAMA.flat()) if (!y.includes(" ")) KATA.add(y);
      }
      const ganti = w.map((x) => {
        if (x.length < 4) return x;
        let b = x, d = x.length > 6 ? 3 : 2;
        for (const y of KATA) {
          const j = jauh(x, y);
          if (j < d) {
            d = j;
            b = y;
          }
        }
        return b;
      });
      if (ganti.join() !== w.join()) {
        R = nilai(ganti.map(kembang));
        if (R.length) betul = ganti.join(" ");
      }
    }
    const had = Math.max(1, Math.ceil(new Set(w).size * 0.6));
    R = R.filter((r) => r[0] >= had);
    return { r: R.sort((a, b) => b[1] + 4 * b[0] - a[1] - 4 * a[0]).map((r) => r[2]), betul };
  }, isiKad2 = function(r) {
    const { k, b, qa } = r;
    if (k.i) return isiLama(k);
    const fiq = !/akidah|tasawuf/.test(b.b), B = (z) => k[z] ? `<section class="bh b${z}">${z === "h" ? fiq ? `<h4>${L1(LBL.h)}</h4>` : "" : `<h4>${L1(LBL[z])}</h4>`}${L1(k[z])}</section>` : "";
    return B("h") + (k.a || []).map((x) => `<figure class="arb"><p lang="ar" dir="rtl">${x.ar}</p><figcaption>${BHS === "en" ? x.en : x.ms}</figcaption></figure>`).join("") + ["s", "p", "c", "q", "m"].map(B).join("") + `<p class="ruj">${k.r ? L2("Rujukan: ", "Source: ") + esc(k.r) : ""}${k.u ? `<br>${L2("Belum disemak pada imbasan kitab asal: ", "Not yet checked against a scan of the source: ")}${esc(L1(k.u))}.<br>` : ""}${pautV(k.v)}</p>`;
  }, hasilP2 = function() {
    const h = cariKad2(cariP);
    if (!h) return null;
    KD = [];
    const tm = temaK(), { betul } = h, semua = h.r.length, r = tm ? h.r.filter((x) => x.b.b === tm) : h.r, luas2 = tm && semua > r.length ? `<button class="tpi" data-a="luas">${L2("Cari dalam semua panduan", "Search all guides")} (${semua})</button>` : "";
    if (!r.length) return `<p class="kcl">${FAg ? L2("Panduan sedang dimuatkan…", "Loading the guide…") : L2("Tiada topik sepadan. Cuba satu perkataan sahaja, contohnya «wuduk» atau «kerusi».", "No matching topic. Try a single word, such as “wudu” or “chair”.")}</p>${luas2}`;
    const qa = r.filter((x) => x.qa), nt = r.filter((x) => !x.qa), had = hadP, S1 = (t, x) => x.length ? `<h3>${t} (${x.length})</h3>${x.slice(0, had).map((y) => kadR(y, 1)).join("")}${x.length > had ? `<button class="tpi" data-a="lagip">${L2("Tunjuk semua", "Show all")}</button>` : ""}` : "";
    return `<p class="kcl" role="status">${betul ? `${L2("Menunjukkan hasil bagi", "Showing results for")} <b>${esc(betul)}</b>. ` : ""}${r.length} ${L2("perkara berkaitan", "related entries")}</p>${S1(L2("Soal jawab", "Questions and answers"), qa)}${S1(L2("Panduan", "Guide"), nt)}${luas2}`;
  }, skPanduan2 = function() {
    muatFA2();
    KD = [];
    if (!bab) return `<div class="lap" data-n><h2>${L2("Panduan agama", "Religious guide")}</h2><p class="kcl">${L2("Taip satu kata kunci. Semua yang berkaitan akan keluar.", "Type one keyword to see everything related.")}</p>${kotakCari()}<div id="mp">${menuU()}</div></div>`;
    if (temaK()) {
      const T = TEMA.find((x) => x[0] === temaK());
      return `<div class="lap" data-n>${kepala(T[0] === "musafir" ? L2("Panduan musafir", "Traveller's guide") : L1(T[2]))}${T[0] === "musafir" ? `<p class="kcl">${L2("Solat jamak dan qasar menurut muktamad mazhab Syafi'i, dengan pandangan lain", "Joining and shortening prayers by the relied-upon Shafi'i view, with other views")}</p>` : ""}${kotakCari()}<div id="mp">${menuT()}</div></div>`;
    }
    const b = (FA || []).find((x) => x.id === bab) || PD.find((x) => x.id === bab);
    if (!b) return `<div class="lap" data-n>${kepala("")}<p class="kcl">${L2("Panduan sedang dimuatkan…", "Loading the guide…")}</p></div>`;
    return `<div class="lap" data-n>${kepala(L1(b.t))}${b.x ? `<p class="kcl">${L1(b.x)}</p>` : ""}${semuaKad2().filter((r) => r.b.id === bab).map((r) => kadR(r)).join("")}${NASIHAT()}</div>`;
  }, jadualkan2 = function() {
    if (!NAT) return "";
    lapor();
    JD = [S.lok.la, S.lok.lo];
    const L = S.lok, t0 = Date.now(), tM = t0 - (WEB ? 0 : 5 * Mn), b = bahagian2(t0, L.tz), E = [], WD = [], nl = L.n.replace(/[|\n]/g, " ");
    for (let i = 0; i < 400; i++) {
      const d = new Date(Date.UTC(b.year, b.month - 1, b.day + i)), h = hari2(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate());
      WD.push(d.toISOString().slice(0, 10) + "|" + SOLAT.map((n) => Math.round(h[n] / Mn)).join(","));
      for (const n of SOLAT) {
        const t = h[n], x = tr(jam(t) + " " + petang(t));
        if (S.mod[n] !== "tutup" && t > tM) E.push([t, "M", NAMA[n], S.mod[n], 0, x, nl]);
        const w = S.awal[n];
        if (w && t - w * Mn > t0) E.push([t - w * Mn + 700, "S", NAMA[n], "awal", w, x, nl]);
      }
    }
    E.sort((a, b2) => a[0] - b2[0]);
    if (NAT.widget) {
      const w = [L.tz, nl, S.reka, BHS].join("|") + "\n" + WD.join("\n");
      if (w !== widLepas) {
        widLepas = w;
        try {
          NAT.widget(w);
        } catch {
        }
      }
    }
    const s = E.map((e) => e.join("|")).join("\n");
    if (s === hantarLepas) return "";
    hantarLepas = s;
    return NAT.jadual(s, L.tz);
  }, bukaKel2 = function() {
    if ($("#kel")) return;
    const d = document.createElement("div");
    d.id = "kel";
    d.className = S.reka;
    d.innerHTML = `<div class="kk" role="dialog" aria-modal="true" aria-labelledby="klt"><div class="ks"><h2 id="klt" tabindex="-1">${JENAMA()}</h2><p class="kcl slog">${L2("Panduan harian seorang Muslim", "A daily guide for every Muslim")}</p><div class="utm"><b>${L2("Tiada iklan langsung", "No adverts at all")}</b><b>${L2("Berfungsi tanpa internet", "Works without internet")}</b><span>${WEB ? L2("Selepas dibuka sekali, waktu solat, kiblat dan panduan agama tetap berfungsi walaupun tiada talian. Al-Quran juga, selepas disimpan.", "Once opened, prayer times, qibla and the religious guide keep working with no connection. So does the Quran once it is stored.") : L2("Waktu solat, azan, kiblat dan panduan agama tetap berfungsi walaupun tiada talian. Al-Quran juga, selepas dimuat turun sekali.", "Prayer times, adhan, qibla and the religious guide keep working with no connection. So does the Quran, once downloaded.")}</span></div><ul>${KEL().map(([i, t, x]) => `<li>${ik(i, 26)}<div><b>${t}</b><span>${x}</span></div></li>`).join("")}</ul></div><div class="kf"><label><input type="checkbox" id="klc" ${S.kel === false ? "checked" : ""}><span>${L2("Jangan tunjukkan lagi apabila aplikasi dibuka", "Do not show this again when the app opens")}</span></label><button id="klb">${L2("Mula", "Start")}</button></div></div>`;
    document.body.appendChild(d);
    $("#klc").onchange = (e) => {
      S.kel = !e.target.checked;
      simpan();
    };
    $("#klb").onclick = tutupKel2;
    d.addEventListener("keydown", (e) => {
      if (e.key === "Escape") tutupKel2();
    });
    $("#klt").focus({ preventScroll: true });
  }, tutupKel2 = function() {
    const d = $("#kel");
    if (!d) return false;
    d.remove();
    if (skrin === "tetap") lukis2(1);
    return true;
  }, mulaKel2 = function() {
    if (S.kel === false || SUB.includes(skrin)) return;
    if (!S.siap) {
      setTimeout(mulaKel2, 700);
      return;
    }
    bukaKel2();
  }, detik2 = function() {
    if (H && kini2() >= H.nx[1]) {
      if (skrin === "utama") lukis2();
      else H = hitung2();
      return;
    }
    A.querySelectorAll("[data-b]").forEach((e) => e.textContent = tr(baki() + " lagi"));
    const w = semasa();
    A.querySelectorAll("[data-j]").forEach((e) => {
      if (e._w !== w) {
        e._w = w;
        e.innerHTML = w;
      }
    });
  }, tepi2 = function() {
    let v;
    if (NAT && NAT.tepi) v = String(NAT.tepi()).split(",").map(Number);
    else if (window.__tepi) v = window.__tepi;
    else {
      if (!PRB) {
        PRB = document.createElement("div");
        PRB.style.cssText = "position:fixed;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)";
        document.body.appendChild(PRB);
      }
      const c = getComputedStyle(PRB);
      v = [c.paddingTop, c.paddingBottom, c.paddingLeft, c.paddingRight].map(parseFloat);
    }
    if (v.length === 4 && v.every((x) => x >= 0)) {
      [IT, IB, IL, IR] = v;
      IT += window.__jalur || 0;
    }
  }, saiz2 = function() {
    const b = bentuk();
    if (b !== BTK && JK && H && $(".pentas,.luas", A)) {
      lukis2(1);
      return;
    }
    const w = innerWidth, h = innerHeight, p = $(".pentas", A), q = $(".luas", A), d = $(".dalam", A), jep = (a, x, y) => Math.max(a, Math.min(x, y));
    if (p) {
      const u = h - IT - IB, v = w - IL - IR, s = Math.min(v / 390, u / 844);
      A.classList.toggle("lebar", v / u > 0.475);
      p.style.transform = `translate(${IL + (v - 390 * s) / 2}px,${IT + (u - 844 * s) / 2}px) scale(${s})`;
    }
    for (const e of [q, d]) if (e) {
      const v = w - IL - IR, u = h - IT - IB, z = e === q ? b === "rebah" ? jep(0.5, 2.4, Math.min(v / 900, u / 500)) : jep(0.5, 2.4, Math.min(v / 460, u / (u < 520 ? 500 : 760))) : v < 600 && u >= 500 ? jep(0.82, 1.35, v / 390) : jep(0.8, 1.5, Math.min(v / 620, u / 560));
      e.style.zoom = z;
      e.style.width = w / z + "px";
      e.style.height = h / z + "px";
      for (const [n, x] of [["--it", IT], ["--ib", IB], ["--il", IL], ["--ir", IR]]) e.style.setProperty(n, x / z + "px");
      e.classList.toggle("pendek", u < 520 && b === "tegak");
      if (e === d) e.classList.toggle("dua", b === "rebah" && v / z >= 780);
    }
    for (const [n, x] of [["--at0", IT], ["--ab0", IB], ["--al0", IL], ["--ar0", IR]]) document.documentElement.style.setProperty(n, x + "px");
    if (LP) LP.invalidateSize();
    if (tpLP) tpLP.invalidateSize();
  }, lukis2 = function(tahan) {
    var _a2, _b, _c;
    if (tahan && skrin === "aduan" && /^ad[xc]$/.test(((_a2 = document.activeElement) == null ? void 0 : _a2.id) || "")) return;
    H = hitung2();
    const y = ((_b = $(".lap", A)) == null ? void 0 : _b.scrollTop) || 0;
    BTK = bentuk();
    if (LP) {
      LP.remove();
      LP = null;
    }
    if (tpLP) {
      tpLP.remove();
      tpLP = null;
    }
    A.className = "app " + S.reka + " klasik timur s-" + skrin + (BTK ? " " + BTK : "");
    A.innerHTML = skrin === "utama" && BTK ? luas() : skrin === "utama" ? `<div class="kabur" style="background-image:url(${S.reka}-k.webp)"></div><div class="pentas"><div class="cm">${["0 -1", "0 1"].map((c) => {
      const [x, y2] = c.split(" ");
      return `<img src="${S.reka}.webp" alt="" style="left:${x * 390}px;top:${y2 * 844}px;transform:scale(${+x ? -1 : 1},${+y2 ? -1 : 1})">`;
    }).join("")}<img src="${S.reka}.webp" alt=""></div>${utama()}${tab()}</div>` : `<div class="latar"></div><div class="dalam">${skrin === "kiblat" ? skKiblat2() : skrin === "beri" ? skBeri2() : skrin === "quran" ? skQuran2() : skrin === "bulan" ? skBulan2() : skrin === "tempat" ? skTempat2() : skrin === "panduan" ? skPanduan2() : skrin === "aduan" ? skAduan2() : skrin === "widget" ? skWidget() : skrin === "tentang" ? skTentang() : skrin === "hakcipta" ? skHak() : skrin === "privasi" ? skPrivasi() : skTetap2()}${tab()}</div>`;
    {
      const l = $(".lap", A);
      if (l) {
        const q = document.createElement("div");
        q.className = "isi " + (skrin === "bulan" || skrin === "panduan" && bab ? "satu" : "");
        q.append(...l.childNodes);
        l.append(q);
      }
    }
    if (!S.siap) A.insertAdjacentHTML("beforeend", mula());
    document.documentElement.lang = BHS;
    terjemah(A);
    saiz2();
    if (tahan && $(".lap", A)) $(".lap", A).scrollTop = y;
    detik2();
    if (skrin === "kiblat") {
      dailGerak2();
      if (kmod === "peta" && adaNet()) pasangPeta2();
    }
    if (skrin === "tetap" && WEB) (_c = window.kemas) == null ? void 0 : _c.boleh().then((x) => {
      const e = $("#vno");
      if (e) e.hidden = !x || Notification.permission === "granted";
    });
    if (skrin === "tempat") {
      pasangTempat2();
      anakPanah2();
    }
    if (NAT) {
      NAT.bar(skrin === "utama" ? !PETAK(S.reka) : !GELAP.includes(S.reka));
      NAT.kompas(skrin === "kiblat" && kmod !== "peta" || skrin === "tempat");
    }
  }, minta2 = function() {
    var _a2;
    if (NAT) {
      gps = "cari";
      NAT.lokasi();
    } else (_a2 = navigator.geolocation) == null ? void 0 : _a2.getCurrentPosition((p) => asli.lokasi(p.coords.latitude, p.coords.longitude, p.coords.accuracy, true, false), () => asli.gps("tolak"));
  }, putar2 = function(ke) {
    cancelAnimationFrame(an);
    const m = hala, d = (ke - m + 540) % 360 - 180, t0 = performance.now();
    const f = (t) => {
      const p = Math.min(1, (t - t0) / 600), e = 1 - (1 - p) ** 3;
      hala = (m + d * e + 360) % 360;
      dailGerak2();
      if (p < 1) an = requestAnimationFrame(f);
    };
    an = requestAnimationFrame(f);
  }, lukisL2 = function() {
    if (menaip()) {
      tnd = true;
      H = hitung2();
      return;
    }
    lukis2(1);
  }, pil2 = function(t, x) {
    PL.innerHTML = "<b></b><span></span>";
    PL.firstChild.textContent = t;
    PL.lastChild.textContent = x || "";
    PL.hidden = false;
    clearTimeout(plT);
    plT = setTimeout(() => PL.hidden = true, x ? 5e3 : 3200);
  }, muatSemula2 = function() {
    try {
      sessionStorage.setItem("sgr", JSON.stringify({ skrin, bab, cariP, kmod, tpK, t: Date.now() }));
    } catch {
    }
    location.reload();
  };
  var gunaNilai = gunaNilai2, bahagian = bahagian2, kini = kini2, dalam = dalam2, daerah = daerah2, zon = zon2, sumber = sumber2, hari = hari2, hijri = hijri2, hitung = hitung2, negara = negara2, kenal = kenal2, pindah = pindah2, ambilLatar = ambilLatar2, skBulan = skBulan2, bulatan = bulatan2, petaDunia = petaDunia2, keadaan = keadaan2, skKiblat = skKiblat2, dailGerak = dailGerak2, pasangPeta = pasangPeta2, skBeri = skBeri2, hasilCari = hasilCari2, skQuran = skQuran2, qPantau = qPantau2, skAduan = skAduan2, skTetap = skTetap2, jarakM = jarakM2, arahKe = arahKe2, tukarOSM = tukarOSM2, stLangsung = stLangsung2, brsTempat = brsTempat2, skTempat = skTempat2, pasangTempat = pasangTempat2, anakPanah = anakPanah2, jawabSC = jawabSC2, muatFA = muatFA2, semuaKad = semuaKad2, cariKad = cariKad2, isiKad = isiKad2, hasilP = hasilP2, skPanduan = skPanduan2, jadualkan = jadualkan2, bukaKel = bukaKel2, tutupKel = tutupKel2, mulaKel = mulaKel2, detik = detik2, tepi = tepi2, saiz = saiz2, lukis = lukis2, minta = minta2, putar = putar2, lukisL = lukisL2, pil = pil2, muatSemula = muatSemula2;
  const $ = (s, e = document) => e.querySelector(s), esc = (s) => String(s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";"), Mn = 6e4, Hr = 36e5, A = $("#app"), NAT = window.Asli || null, WEB = !!(NAT && NAT.web);
  const { kira, kiblat, posisi, bulan, saatKiblat, deklinasi, muatWMM } = Enjin;
  let JK, ZP, BD, DN, NG_;
  const ASAL = { v: 1, reka: "kubah", auto: true, lok: { n: "Kota Bharu", k: "MY", la: 6.125, lo: 102.238, tz: "Asia/Kuala_Lumpur" }, mod: { subuh: "azan", syuruk: "tutup", zuhur: "azan", asar: "azan", maghrib: "azan", isyak: "azan" }, awal: { subuh: 10, syuruk: 0, zuhur: 0, asar: 0, maghrib: 10, isyak: 0 }, ubah: {}, asar: 1, az: { biasa: "asal", subuh: "asal" }, nmf: {}, paksa: false, kuat: 1, siap: false, lt: 0, bhs: "" };
  const LTR = !!window.__latar;
  let S = structuredClone(ASAL);
  try {
    const s = JSON.parse(LTR ? NAT.nilai() : localStorage.getItem("waktu"));
    if (s) S = { ...S, ...s, mod: { ...S.mod, ...s.mod }, awal: { ...S.awal, ...s.awal }, az: { ...S.az, ...s.az } };
  } catch {
  }
  if (!S.bhs) S.bhs = /^(ms|id)/i.test(navigator.language || "ms") ? "ms" : "en";
  BHS = S.bhs;
  const simpan = () => {
    var _a2;
    if (LTR) return;
    try {
      localStorage.setItem("waktu", JSON.stringify(S));
    } catch {
    }
    (_a2 = window.Akaun) == null ? void 0 : _a2.catat();
  };
  const NILAI = (s) => {
    const u = Object.fromEntries(SOLAT.filter((n) => s.ubah[n]).map((n) => [n, s.ubah[n]])), z = (k) => s.az[k] === "sendiri" ? null : s.az[k];
    return { reka: s.reka, tempat: s.auto ? { auto: true } : { auto: false, lok: s.lok }, mod: SOLAT.map((n) => s.mod[n]), awal: SOLAT.map((n) => s.awal[n]), ubah: Object.keys(u).length ? { k: s.lok.k, u } : null, asar: s.asar, azan: { biasa: z("biasa"), subuh: z("subuh") }, paksa: !!s.paksa, kuat: s.kuat, bhs: s.bhs, kel: s.kel !== false, langsung: s.langsung !== false };
  };
  const CARA = ["azan", "getar", "senyap", "tutup"];
  let skrin = "utama", sim = null, hala = 0, kmod = "kompas", cari = "", H = null, IT = 0, IB = 0, pesan = "", gps = "", ofset0 = 0;
  const fm = {};
  const ofs = (t, tz) => {
    const b = bahagian2(t, tz);
    return Date.UTC(b.year, b.month - 1, b.day, b.hour, b.minute, b.second) - Math.floor(t / 1e3) * 1e3;
  };
  const jam = (t, tz = S.lok.tz) => {
    const b = bahagian2(t, tz);
    let h = b.hour % 12 || 12;
    return h + ":" + String(b.minute).padStart(2, "0");
  };
  const petang = (t, tz = S.lok.tz) => {
    const h = bahagian2(t, tz).hour;
    return h >= 19 ? "mlm" : h >= 12 ? "ptg" : "pg";
  };
  const M0 = Date.UTC(2026, 11, 1);
  const kataTempat = () => {
    const L = S.lok, z = sumber2().z;
    return L2("Kini di ", "Now in ") + L.n + (z ? L2(", zon ", ", zone ") + z : L.k !== "MY" ? ", " + negaraN(L.k) : "");
  };
  const lapor = () => {
    if ((NAT == null ? void 0 : NAT.tempat) && !LTR) NAT.tempat(!!(S.auto && S.siap), S.lok.la, S.lok.lo, JSON.stringify(S));
  };
  const I = {
    tetap: '<circle cx="12" cy="12" r="3.2"/><path d="M12 3v2.600M12 18.400V21M3 12h2.600M18.4 12H21M5.6 5.600l1.9 1.900M16.5 16.500l1.9 1.900M18.4 5.600l-1.9 1.900M7.5 16.500l-1.9 1.9"/>',
    tutup: '<circle cx="12" cy="12" r="8.5"/><path d="M6 6l12 12"/>',
    quran: '<path d="M12 6.6C9.6 4.9 6.500 4.500 3.500 4.900v13.200c3-.4 6.100 0 8.500 1.700 2.400-1.700 5.500-2.100 8.500-1.700V4.900c-3-.4-6.100 0-8.500 1.700zM12 6.6v13.200"/>',
    utama: '<path d="M3 11.5 12 4l9 7.5M5.5 10v9.5h13V10"/>',
    kiblat: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8z"/>',
    beri: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15zM10 21h4"/>',
    tempat: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.500C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    azan: '<path d="M4 9.500v5h3.500L12 18.500v-13L7.5 9.500zM15.5 9a4 4 0 0 1 0 6M18 6.500a7.5 7.5 0 0 1 0 11"/>',
    getar: '<rect x="8" y="4" width="8" height="16" rx="2"/><path d="M4.5 8v8M19.5 8v8M2 10v4M22 10v4"/>',
    senyap: '<path d="M6 16.500V11a6 6 0 0 1 9.5-4.900M18 11v5.500l1.5 2H8M10 21h4M4 4l16 17"/>'
  };
  Object.assign(I, { widget: '<rect x="4" y="4" width="7" height="7" rx="1.500"/><rect x="13" y="4" width="7" height="7" rx="1.500"/><rect x="4" y="13" width="16" height="7" rx="1.500"/>', aduan: '<path d="M4 5h16v11H10l-4.500 4v-4H4z"/><path d="M12 8v3.500M12 13.600v.1"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.500M12 7.600v.1"/>', hak: '<circle cx="12" cy="12" r="9"/><path d="M15 9.400a4 4 0 1 0 0 5.200"/>', sulit: '<rect x="5" y="10.500" width="14" height="9.500" rx="2"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500"/>' });
  const ik = (n, s = 22) => `<svg class="ik" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
  const SUB = ["widget", "aduan", "tentang", "hakcipta", "privasi"], TB = [["utama", "Waktu", "utama"], ["kiblat", "Kiblat", "kiblat"], ["quran", "Al-Quran", "quran"], ["tempat", "Tempat", "tempat"], ["panduan", "Panduan agama", "buku"], ["tetap", "Tetapan", "tetap"]], tab = () => `<nav class="tab">${TB.map(([k, n, i]) => `<button data-s="${k}" ${skrin === k || k === "utama" && skrin === "bulan" || k === "tetap" && (skrin === "beri" || SUB.includes(skrin)) ? 'aria-current="page"' : ""}>${ik(i)}<span>${n}</span></button>`).join("")}</nav>`;
  const senarai = (f) => SOLAT.map((n, j) => f(n, jam(H.h[n]), petang(H.h[n]), H.i === j || H.i < 0 && n === "isyak", j < H.i, S.mod[n])).join("");
  const KP = () => `<header><button data-s="tetap" class="lok">${ik("tempat", 18)}<span data-n>${esc(S.lok.n)}</span></button><button data-s="bulan" class="tk">${H.tarikh}<br>${H.hij}</button></header><div class="nmu" data-n><b>Muslim Torch</b><small>Pelita Muslim</small></div>`, BR = (n, j, p, k, l, m) => `<li class="${k ? "k" : ""}"><b>${NAMA[n]}</b>${ik(m, 17)}<span>${j}<i>${p}</i></span></li>`;
  const semasa = () => jam(kini2()) + "<i>" + tr(petang(kini2())) + "</i>", BSR = () => `<div class="besar"><b>Sekarang</b><strong data-j data-n>${semasa()}</strong><em><span>${NAMA[H.nx[0]]}</span> <span>${jam(H.nx[1])}</span></em><span data-b></span></div>`;
  const utama = () => `${KP()}${BSR()}${PETAK(S.reka) ? `<ul class="ptt">${senarai((n, j, p, k) => `<li class="${k ? "k" : ""}"><b>${NAMA[n]}</b><span>${j}</span></li>`)}</ul>` : `<ul class="brs">${senarai(BR)}</ul>`}`;
  const luas = () => `<div class="luas"><div class="lt"></div>${KP()}<div class="tgh"><div class="seni">${BSR()}</div>${PETAK(S.reka) ? `<ul class="ptt">${senarai((n, j, p, k) => `<li class="${k ? "k" : ""}"><b>${NAMA[n]}</b><span>${j}</span></li>`)}</ul>` : `<ul class="brs">${senarai(BR)}</ul>`}</div>${tab()}</div>`;
  const kaabah = '<path d="M-13-10 0-15 13-10V8L0 14-13 8z" fill="#14110f"/><path d="M-13-10 0-5 13-10 0-15z" fill="#3a332c"/><path d="M-13-4.5 0 1V4L-13-1.500zM13-4.5 0 1V4L13-1.500z" fill="#e2b13c"/>';
  const R3 = Math.PI / 180;
  let sen = { mag: null, giro: null, ralat: -1, medan: 0, tepat: 3, arah: null, kg: null, condong: 0 }, lang0 = null, dahOk = false, LP = null;
  const adaNet = () => NAT ? NAT.rangkaian() : navigator.onLine;
  let K = null;
  const medanBiasa = () => sen.medan >= 22 && sen.medan <= 68;
  const teksKompas = () => {
    if (sen.mag === false && sen.tolak) return ["Kompas belum dibenarkan. Tutup dan buka semula aplikasi, kemudian tekan Benarkan. Peta, Matahari dan Bulan tetap boleh digunakan.", "kuning"];
    if (sen.mag === false) return ["Telefon ini tiada kompas. Guna Peta, Matahari atau Bulan.", "merah"];
    if (sen.arah == null) return ["Menunggu sensor kompas…", ""];
    if (sen.medan && !medanBiasa()) return ["Ada gangguan besi atau magnet berhampiran. Beralih sedikit, atau guna Matahari, Bulan atau Peta.", "merah"];
    if (sen.tepat < 2 || sen.ralat > 20) return ["Kompas belum tepat. Gerakkan telefon membentuk angka 8 beberapa kali.", "kuning"];
    return ["Kompas sedia digunakan. Letakkan telefon mendatar.", "hijau"];
  };
  const izin = () => NAT ? NAT.izin().split(",").map(Number) : [1, 1, 1], CR = [["azan", "Azan"], ["getar", "Getar"], ["senyap", "Senyap"], ["tutup", "Tutup"]];
  const NGm = { ms: new Intl.DisplayNames(["ms"], { type: "region" }), en: new Intl.DisplayNames(["en"], { type: "region" }) }, negaraN = (k) => NGm[BHS].of(k), nf = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const GT = { cari: "Mencari lokasi melalui GPS…", mati: "Lokasi telefon ditutup. Hidupkan GPS, atau cari bandar di bawah.", tolak: "Kebenaran lokasi tidak diberikan. Cari bandar di bawah, atau benarkan dalam tetapan telefon.", gagal: "Lokasi tidak dapat dibaca. Cari bandar di bawah." };
  const qKead = () => {
    if (WEB || !(NAT == null ? void 0 : NAT.quran)) return { siap: 1, kerja: 0, pc: 100, v: "", ralat: "" };
    const [a, b, c, d, e] = NAT.quran().split("|");
    return { siap: +a, kerja: +b, pc: +c, v: d, ralat: e };
  };
  const QR = { rangkaian: "Muat turun terhenti. Semak internet dan cuba lagi; ia akan disambung dari tempat tadi.", ruang: "Ruang telefon tidak mencukupi. Kosongkan kira-kira 100 MB dan cuba lagi.", asli: "Versi al-Quran ini memerlukan Muslim Torch (Pelita Muslim) yang lebih baharu. Kemas kini aplikasi dahulu." };
  let qAuto = false, qT = 0;
  async function bukaQuran() {
    if (!WEB && (NAT == null ? void 0 : NAT.quranBuka)) {
      NAT.quranBuka();
      return;
    }
    if (!navigator.onLine) {
      let a = false;
      try {
        a = (await caches.keys()).some((k) => k.startsWith("app-"));
      } catch {
      }
      if (!a) {
        const e = $("#qst");
        if (e) e.textContent = tr("Kali pertama memerlukan internet.");
        return;
      }
    }
    location.href = "/mushaf-waqaf/?pelita=1" + (BHS === "en" ? "&bhs=en" : "");
  }
  const baris = (s, i, t, x) => `<button class="kad pgi" data-s="${s}" data-n>${ik(i, 26)}<span><b>${t}</b><i>${x}</i></span><em>›</em></button>`, atas = (t) => `<button class="blk" data-s="tetap">${ik("balik", 22)}${L2("Tetapan", "Settings")}</button><h2>${t}</h2>`;
  const GG = '<svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';
  let akP = false;
  const kadAkaun = () => {
    const k = window.Akaun;
    if (!k) return "";
    const a = k.ini();
    return `<div class="kad akn" data-n><b>${L2("Akaun Google", "Google account")}</b>${a ? `<p class="ake">${esc(a.e)}</p><p class="kcl" id="aks" role="status">${k.keadaan()}</p><div class="tri dua"><button data-a="aks">${L2("Segerakkan", "Sync now")}</button><button data-a="akk">${L2("Log keluar", "Sign out")}</button></div><button class="tpi" data-a="akp">${akP ? L2("Tekan sekali lagi untuk memadam semuanya", "Tap again to delete everything") : L2("Padam data akaun", "Delete account data")}</button>${akP ? `<p class="kcl">${L2("Ini juga memadam simpanan bacaan al-Quran dalam akaun ini.", "This also deletes the Quran readings saved in this account.")}</p>` : ""}` : `<p>${k.tamat() ? L2("Log masuk sudah tamat. Sila log masuk semula.", "Your sign-in has expired. Please sign in again.") : L2("Log masuk dengan akaun yang sama pada mana-mana peranti. Tetapan dan simpanan bacaan al-Quran tuan akan ada di situ.", "Sign in with the same account on any device. Your settings and saved Quran readings will be there.")}</p><button class="gsi" data-a="akm">${GG}<span>${L2("Log masuk dengan Google", "Sign in with Google")}</span></button><p class="kcl">${L2("Tidak wajib. Aplikasi berfungsi seperti biasa tanpa akaun.", "Optional. The app works fully without an account.")}</p>`}</div>`;
  };
  let adK = "", adX = "", adC = "", adS = "";
  const ADK = () => [["waktu", L2("Waktu solat", "Prayer times")], ["azan", L2("Azan dan pemberitahuan", "Adhan and alerts")], ["kiblat", L2("Kiblat", "Qibla")], ["quran", L2("Al-Quran", "Quran")], ["tempat", L2("Masjid dan makanan halal", "Mosques and halal food")], ["panduan", L2("Kesilapan dalam panduan", "A mistake in the guide")], ["akaun", L2("Log masuk dan akaun", "Sign-in and account")], ...(NAT == null ? void 0 : NAT.langganan) ? [["langganan", L2("Langganan dan bayaran", "Subscription and payment")]] : [], ["cadangan", L2("Cadangan", "Suggestion")], ["lain", L2("Lain-lain", "Something else")]];
  const peranti = () => {
    var _a2;
    const u = navigator.userAgent, m = /Android ([\d.]+)(?:; ([^;)]+))?/.exec(u);
    return (m ? "Android " + m[1] + (m[2] && m[2] !== "K" ? ", " + m[2].replace(/ Build.*/, "") : "") : ((_a2 = /iPhone|iPad/.exec(u)) == null ? void 0 : _a2[0]) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1 ? "iPad" : "Komputer")).slice(0, 60) + (WEB ? " (" + L2("pelayar", "browser") + ")" : "");
  };
  const maklumat = () => ({ v: VERSI.v, a: (NAT == null ? void 0 : NAT.langganan) ? "Plus" : WEB ? "Web" : "Android", p: peranti(), b: BHS });
  async function hantarAduan() {
    const l = (t) => {
      adS = t;
      lukis2(1);
      const e = $("#ads");
      e && e.scrollIntoView({ block: "nearest" });
    };
    adX = adX.trim();
    if (!adK) return l(L2("Pilih dahulu aduan ini tentang apa.", "First choose what this is about."));
    if (adX.length < 10) return l(L2("Ceritakan sedikit lagi supaya masalah itu dapat difahami.", "Please describe it a little more so it can be understood."));
    if (!Aduan.muat(adX)) return l(L2("Teks ini terlalu panjang. Pendekkan sedikit.", "This text is too long. Please shorten it."));
    const d = [adK, adX, adC.trim(), maklumat()];
    l(L2("Sedang dihantar…", "Sending…"));
    let ok = false;
    try {
      ok = await Aduan.hantar(...d);
    } catch {
    }
    adK = adX = adC = "";
    l(ok ? L2("Terima kasih. Aduan sudah dihantar. Jawapan akan muncul di halaman ini.", "Thank you. Your report has been sent. Any reply will appear on this page.") : L2("Tiada sambungan. Aduan disimpan dan akan dihantar sendiri apabila ada internet.", "No connection. Your report is saved and will be sent when there is internet."));
  }
  const kalH = () => {
    try {
      return +localStorage.getItem("kalH") || 0;
    } catch {
      return 0;
    }
  }, tkh = (t) => new Date(t).toLocaleDateString(BHS === "en" ? "en-GB" : "ms-MY", { day: "numeric", month: "long", year: "numeric" });
  const skWidget = () => {
    var _a2;
    const L = (x) => "<ol>" + x.map((y) => `<li>${y}</li>`).join("") + "</ol>";
    if (WEB) return `<div class="lap" data-n>${atas("Widget")}<div class="kad"><b>${L2("Widget pada iPhone", "Widget on iPhone")}</b><p>${L2("Apple membenarkan widget sendiri hanya untuk aplikasi dari App Store. Muslim Torch (Pelita Muslim) menggunakan widget Kalendar yang sudah ada dalam iPhone: waktu solat seterusnya dipaparkan pada skrin utama atau skrin kunci, tanpa internet.", "Apple allows custom widgets only for App Store apps. Muslim Torch (Pelita Muslim) uses the Calendar widget already on your iPhone: the next prayer time appears on the Home or Lock Screen, without internet.")}</p></div>
 <div class="kad"><b>${L2("Langkah 1: masukkan waktu solat", "Step 1: add the prayer times")}</b><p>${L2("Tekan butang ini, kemudian pilih Tambah Semua (Add All). Kalendar menerima waktu bagi 60 hari dan turut mengingatkan tuan pada setiap waktu.", "Press this button, then choose Add All. Calendar receives 60 days of times and also reminds you at each prayer.")}</p><button class="utama" data-a="ics">${L2("Masukkan ke Kalendar", "Add to Calendar")}</button>${kalH() ? `<p class="kcl">${kalH() > Date.now() ? L2("Dimasukkan hingga ", "Added up to ") : L2("Sudah tamat pada ", "Ended on ")}${tkh(kalH())}.</p>` : ""}</div>
 <div class="kad"><b>${L2("Langkah 2: letak widget di skrin utama", "Step 2: place the widget on the Home Screen")}</b>${L([L2("Tekan lama pada ruang kosong di skrin utama.", "Touch and hold an empty area of the Home Screen."), L2("Tekan Edit (atau tanda +) di atas, kemudian Tambah Widget (Add Widget).", "Tap Edit (or the + sign) at the top, then Add Widget."), L2("Cari Kalendar (Calendar) dan pilih saiz Seterusnya (Up Next) atau Senarai (List).", "Search for Calendar and choose the Up Next or List size."), L2("Tekan Tambah Widget, kemudian Selesai.", "Tap Add Widget, then Done.")])}</div>
 <div class="kad"><b>${L2("Pada skrin kunci", "On the Lock Screen")}</b>${L([L2("Tekan lama pada skrin kunci, kemudian Sesuaikan (Customize) dan Skrin Kunci.", "Touch and hold the Lock Screen, then Customize and Lock Screen."), L2("Tekan ruang widget di bawah jam dan pilih Kalendar.", "Tap the widget area below the clock and choose Calendar.")])}</div></div>`;
    const p = !!((_a2 = NAT == null ? void 0 : NAT.widgetBoleh) == null ? void 0 : _a2.call(NAT));
    return `<div class="lap" data-n>${atas("Widget")}<div class="kad"><b>${L2("Waktu solat pada skrin utama", "Prayer times on your home screen")}</b><p>${L2("Widget menunjukkan waktu seterusnya dan baki masa, tanpa membuka aplikasi dan tanpa internet. Warnanya mengikut reka bentuk yang tuan pilih di Tetapan.", "The widget shows the next prayer and the time left, without opening the app and without internet. It follows the design you choose in Settings.")}</p></div>
 ${[["lebar", L2("Waktu solat hari ini", "Today's prayer times"), L2("Enam waktu dan waktu seterusnya. Kecilkan tingginya untuk mendapat satu baris.", "Six times and the next prayer. Make it shorter for a single row.")], ["kecil", L2("Waktu seterusnya", "Next prayer"), L2("Kecil, dengan kiraan detik.", "Small, with a live countdown.")]].map(([k, t, x]) => `<div class="kad wdg"><img class="${k}" src="wp-${k}.webp" alt=""><b>${t}</b><p>${x}</p>${p ? `<button class="utama" data-a="wpin" data-i="${k}">${L2("Letak di skrin utama", "Add to home screen")}</button>` : ""}</div>`).join("")}
 <div class="kad"><b>${p ? L2("Atau letak sendiri", "Or add it yourself") : L2("Cara meletakkannya", "How to add it")}</b>${L([L2("Tekan lama pada ruang kosong di skrin utama telefon.", "Touch and hold an empty area of the home screen."), L2("Tekan Widget.", "Tap Widgets."), L2("Cari Muslim Torch (Pelita Muslim), tekan lama pada widget pilihan dan seret ke skrin utama.", "Find Muslim Torch (Pelita Muslim), then touch and hold a widget and drag it to the home screen."), L2("Tekan lama pada widget itu untuk mengubah saiznya.", "Touch and hold the widget to resize it.")])}</div></div>`;
  };
  const skTentang = () => `<div class="lap" data-n>${atas(L2("Tentang aplikasi", "About this app"))}<div class="kad"><b>${JENAMA(VERSI.v)}</b><p>${L2("Panduan harian seorang Muslim: waktu solat, kiblat, al-Quran, tempat berdekatan dan panduan fardu ain dalam satu aplikasi.", "A daily guide for a Muslim: prayer times, qibla, the Quran, nearby places and essential Islamic knowledge in one app.")}</p><button class="tpi" data-a="kel">${L2("Lihat semua kelebihan", "See everything it offers")}</button></div>
 <div class="kad"><b>${L2("Pembangun", "Developer")}</b><p>${L2("Disusun dan diterbitkan oleh Muslim Torch (Pelita Muslim).", "Compiled and published by Muslim Torch (Pelita Muslim).")}</p></div>
 <div class="kad"><b>${L2("Asas kandungan", "Basis of the content")}</b><p>${L2("Panduan hukum mengikut muktamad mazhab Syafi'i dan akidah Ahli Sunnah wal Jamaah menurut Asya'irah dan Maturidiyyah. Sumber setiap hukum dinyatakan pada kadnya.", "Rulings follow the relied-upon Shafi'i view, with the creed of Ahl al-Sunnah wal-Jama'ah according to the Ash'aris and Maturidis. The source of each ruling is given on its card.")}</p><p>${L2("Waktu solat di Malaysia mengikut jadual rasmi JAKIM. Aplikasi ini bukan aplikasi rasmi JAKIM atau mana-mana jabatan agama.", "Prayer times in Malaysia follow the official JAKIM timetable. This is not an official app of JAKIM or any religious department.")}</p><p>${L2("Aplikasi ini membantu, bukan menggantikan, pengajian dengan guru. Bagi keadaan khusus, rujuk pejabat mufti negeri tuan.", "The app supports, and does not replace, learning with a teacher. For a particular situation, consult your state mufti's office.")}</p></div>
 <div class="kad"><b>${L2("Apa yang baharu dalam versi ini", "What is new in this version")}</b><ul>${(BHS === "en" && VERSI.en || VERSI.baharu || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div></div>`;
  const skHak = () => `<div class="lap">${atas(L2("Hak cipta", "Copyright")).replace("<button", "<button data-n").replace("<h2", "<h2 data-n")}<div class="kad" data-n><b>© 2026 Muslim Torch (Pelita Muslim)</b><p>${L2("Hak cipta terpelihara. Reka bentuk aplikasi, kod, ikon dan teks panduan tidak boleh disalin, diubah, diterbitkan semula atau dijual tanpa izin bertulis pemiliknya.", "All rights reserved. The app design, code, icons and guide text may not be copied, altered, republished or sold without the owner's written permission.")}</p><p>${L2("Panduan fiqah di sini merujuk kitab al-Risalah al-Jami'ah dan kitab-kitab lain, berdasarkan hukum muktamad mazhab Syafi'i.", "The fiqh guides here refer to al-Risalah al-Jami'ah and other books, based on the relied-upon rulings of the Shafi'i school.")}</p></div>
 <div class="kad"><b data-n>${L2("Karya dan data pihak lain", "Works and data of others")}</b><p class="kcl" data-n>${L2("Hak cipta di atas tidak meliputi bahan berikut. Setiap satunya kekal hak pemiliknya dan digunakan mengikut lesennya.", "The notice above does not cover the following. Each remains the right of its owner and is used under its own licence.")}</p><p class="kcl">Data: JAKIM e-Solat; sempadan zon mptwaktusolat; bandar GeoNames (CC BY 4.0); sempadan negara Natural Earth; medan magnet WMM2025 (NOAA/NCEI); masjid, surau dan makanan halal © penyumbang OpenStreetMap (ODbL) serta Overture Maps Foundation (CDLA-Permissive 2.0, Apache 2.0); peta dalam talian © penyumbang OpenStreetMap. Fon El Messiri, Aref Ruqaa, Marcellus dan Amiri (OFL). Leaflet (BSD-2). <span data-n>${L2("Foto reka bentuk tiga masjid: TheHadiRahim (Masjid Nabawi), Wurzelgnohm (Masjidil Haram) dan Kubah al-Sakhrah di kawasan Masjid al-Aqsa; Wikimedia Commons, CC0, disunting.", "Photos in the three mosque designs: TheHadiRahim (the Prophet’s Mosque), Wurzelgnohm (Masjid al-Haram) and the Dome of the Rock in the al-Aqsa compound; Wikimedia Commons, CC0, edited.")}</span> Rakaman azan: <span data-n>${L2("Fouad Adan (azan biasa dan Subuh), domain awam, Internet Archive, disunting supaya takbir pembukaannya lengkap; “Muezzin in Aswan” oleh kevp888, freesound.org/s/885000, CC BY 4.0, dipotong dan dilaras kelantangannya.", "Fouad Adan (regular and Fajr), public domain, Internet Archive, edited so that the opening takbirs are complete; “Muezzin in Aswan” by kevp888, freesound.org/s/885000, CC BY 4.0, trimmed and levelled.")}</span></p><p class="kcl" data-n>${L2("Al-Quran: fon halaman mushaf, rakaman bacaan Syeikh Mahmud Khalil al-Husari dan tafsir Nurul Ihsan kekal hak pemilik masing-masing. Petikan kitab ulama dinyatakan sumbernya pada setiap kad.", "Quran: the mushaf page fonts, the recordings of Shaykh Mahmud Khalil al-Husari and the Nurul Ihsan commentary remain the right of their owners. Quotations from scholars' books are credited on each card.")}</p></div></div>`;
  const skPrivasi = () => `<div class="lap" data-n>${atas(L2("Privasi", "Privacy"))}<div class="kad"><b>${L2("Tanpa akaun", "Without an account")}</b><p>${L2("Tetapan disimpan dalam peranti sahaja. Waktu solat dan kiblat dikira dalam peranti; lokasi tepat tidak dihantar kepada kami. Jika tuan membenarkan lokasi sepanjang masa, telefon menyemak sendiri sama ada tuan sudah berpindah supaya azan mengikut zon yang betul; semakan itu juga kekal dalam telefon.", "Settings stay on the device. Prayer times and qibla are worked out on the device; your exact location is not sent to us. If you allow location all the time, the phone itself checks whether you have moved so the adhan follows the right zone; that check also stays on the phone.")}</p><p>${L2("Untuk mengesan masjid dan makanan halal terkini, kedudukan anggaran dihantar kepada OpenStreetMap. Ini boleh ditutup di bahagian Tempat.", "To find current mosques and halal food, an approximate position is sent to OpenStreetMap. You can turn this off under Places.")}</p></div>
 <div class="kad"><b>${L2("Jika tuan log masuk dengan Google", "If you sign in with Google")}</b><p>${L2("Google memberikan nama, e-mel dan gambar profil. Kata laluan tuan tidak pernah sampai kepada aplikasi ini.", "Google provides your name, email and profile picture. Your password never reaches this app.")}</p><p>${L2("Yang disimpan dalam akaun: reka bentuk, bahasa, bandar pilihan, pilihan azan dan peringatan, pelarasan waktu, serta simpanan bacaan al-Quran. Kedudukan GPS tidak disimpan.", "Kept in the account: design, language, chosen city, adhan and reminder choices, time adjustments and saved Quran readings. Your GPS position is not kept.")}</p><p>${L2("Data disimpan melalui Google Firebase dan dikongsi dengan aplikasi Mushaf Waqaf dalam akaun yang sama. Pembangun mempunyai akses teknikal, tetapi data tidak dijual, tidak dikongsi dan tidak digunakan untuk iklan. Untuk memadamnya, tekan Padam data akaun di Tetapan.", "It is stored with Google Firebase and shared with the Mushaf Waqaf app under the same account. The developer has technical access, but the data is not sold, shared or used for advertising. To delete it, tap Delete account data in Settings.")}</p></div>
 <div class="kad"><b>${L2("Jika tuan menghantar aduan", "If you send a report")}</b><p>${L2("Yang dihantar: teks aduan, telefon atau e-mel jika tuan mengisinya, versi aplikasi, jenis peranti dan bahasa. Semuanya disulitkan sebelum dihantar melalui Google Firebase atau perkhidmatan ntfy, dan hanya pembangun dapat membacanya.", "What is sent: your text, your phone or email if you give it, the app version, device type and language. It is all encrypted before passing through Google Firebase or the ntfy service, and only the developer can read it.")}</p></div></div>`;
  const L2 = (m, e) => BHS === "en" ? e : m, JT = () => [L2("Masjid", "Mosque"), L2("Surau / musolla", "Prayer room"), L2("Makanan halal", "Halal food"), L2("Kedai halal", "Halal shop")];
  let tpK = "solat", tpH = null, tpKunci = "", tpHad = 30, tpNet = "", tpLP = null, TS = null;
  const petak = {};
  const titik = () => sen.pos && S.auto ? sen.pos : [S.lok.la, S.lok.lo];
  async function muatPetak(k) {
    if (petak[k]) return petak[k];
    const [a, b] = k.split("_").map(Number), t = await fetch("tempat/" + k + ".txt").then((r) => r.ok ? r.text() : ""), R = [];
    for (const l of t.split("\n")) {
      if (!l) continue;
      const i = l.indexOf(","), j = l.indexOf(",", i + 1);
      R.push([+l[0], a * 3 - 90 + parseInt(l.slice(1, i), 36) / 1e5, b * 3 - 180 + parseInt(l.slice(i + 1, j), 36) / 1e5, l.slice(j + 1)]);
    }
    const q = Object.keys(petak);
    if (q.length > 24) delete petak[q[0]];
    return petak[k] = R;
  }
  async function dekat(la, lo, mk) {
    TS = TS || new Set(await fetch("tempat/senarai.json").then((r) => r.json()));
    const dr = (p) => mk ? p[0] % 4 > 1 : p[0] % 4 < 2;
    let H2 = [];
    const KW = KWS.filter((k) => jarakM2(la, lo, k.la, k.lo) < 17e4);
    for (const km of [8, 40, 160]) {
      const dy = km / 111.2, dx = Math.min(179, dy / Math.max(0.03, Math.cos(la * R3))), K2 = /* @__PURE__ */ new Set();
      for (let y = Math.floor((la - dy + 90) / 3); y <= Math.floor((la + dy + 90) / 3); y++) for (let x = Math.floor((lo - dx + 180) / 3); x <= Math.floor((lo + dx + 180) / 3); x++) {
        const k = y + "_" + (x % 120 + 120) % 120;
        if (TS.has(k)) K2.add(k);
      }
      H2 = [];
      const G = /* @__PURE__ */ new Map(), kg = (a, b) => Math.floor(a / 15e-4) + "_" + Math.floor(b / 15e-4), dkt = (p, m) => {
        const a = Math.floor(p[1] / 15e-4), b = Math.floor(p[2] / 15e-4);
        for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const q of G.get(a + i + "_" + (b + j)) || []) if (jarakM2(p[1], p[2], q[1], q[2]) < m) return q;
        return null;
      }, had = mk ? 25 : 75;
      for (const k of KW) for (const p of k.R) if (dr(p)) {
        const r = jarakM2(la, lo, p[1], p[2]);
        if (r < km * 1e3 && !dkt(p, 8)) {
          const q = [p[0], p[1], p[2], p[3], 1], g = kg(p[1], p[2]);
          (G.get(g) || G.set(g, []).get(g)).push(q);
          H2.push([r, q]);
        }
      }
      for (const k of K2) for (const p of await muatPetak(k)) if (dr(p)) {
        const r = jarakM2(la, lo, p[1], p[2]);
        if (r >= km * 1e3) continue;
        const q = dkt(p, had);
        if (q) {
          if (!q[3] && p[3]) q[3] = p[3];
          continue;
        }
        if (p[0] < 4 && KW.some((k2) => k2.penuh && Date.now() - k2.t < 30 * 864e5 && jarakM2(k2.la, k2.lo, p[1], p[2]) < k2.r - 150)) continue;
        H2.push([r, p]);
      }
      if (H2.length >= 25) break;
    }
    return H2.sort((a, b) => a[0] - b[0]).slice(0, 300);
  }
  let KWS = [];
  try {
    KWS = JSON.parse(localStorage.getItem("langsung")) || [];
  } catch {
  }
  const simpanKW = () => {
    KWS.sort((a, b) => b.t - a.t);
    KWS.length = Math.min(KWS.length, 14);
    for (; ; ) {
      try {
        localStorage.setItem("langsung", JSON.stringify(KWS));
        return;
      } catch {
        if (KWS.length < 2) return;
        KWS.length = KWS.length >> 1;
      }
    }
  };
  const kawasan = (la, lo) => KWS.find((k) => jarakM2(la, lo, k.la, k.lo) < Math.max(1500, k.r * 0.4));
  let tpSeb = 0, tpSbk = false;
  async function ambil(u, ms) {
    const c = new AbortController(), t = setTimeout(() => c.abort(), ms);
    try {
      const r = await fetch(u, { signal: c.signal });
      return r.ok ? await r.json() : null;
    } catch {
      return null;
    } finally {
      clearTimeout(t);
    }
  }
  async function kesan(paksa) {
    const [a, b] = titik(), la = +a.toFixed(2), lo = +b.toFixed(2);
    if (tpSbk || !adaNet() || !paksa && (S.langsung === false || Date.now() < tpSeb)) return;
    const ada2 = kawasan(a, b);
    if (!paksa && ada2 && Date.now() - ada2.t < (ada2.penuh ? 864e5 : 36e5)) return;
    tpSbk = true;
    tpNet = "cari";
    if (skrin === "tempat") lukis2(1);
    let R = null, penuh = false, r = 6e3;
    const PL2 = ["overpass-api.de", "overpass.private.coffee", "overpass.kumi.systems"], tanya = async (r2) => {
      const L = `(around:${r2},${la},${lo})`, q = `[out:json][timeout:25];(nwr["amenity"="place_of_worship"]["religion"="muslim"]${L};nwr["amenity"="prayer_room"]${L};nwr["diet:halal"~"yes|only"]${L};nwr["cuisine"~"halal"]${L};nwr["amenity"~"^(restaurant|fast_food|cafe|food_court)$"]["name"~"halal|حلال",i]${L};);out center tags 1200;`;
      for (const s of PL2) {
        const d = await ambil("https://" + s + "/api/interpreter?data=" + encodeURIComponent(q), 27e3);
        if (d && !d.remark && d.elements) {
          PL2.sort((x, y) => (y === s) - (x === s));
          return d.elements;
        }
      }
      return null;
    };
    let E = await tanya(r);
    if (E && E.length < 12) {
      const F = await tanya(3e4);
      if (F) {
        E = F;
        r = 3e4;
      }
    }
    if (E) {
      R = tukarOSM2(E);
      penuh = E.length < 1200;
    } else {
      const v = `${lo - 0.08},${la + 0.08},${lo + 0.08},${la - 0.08}`;
      R = [];
      let ok = false;
      for (const [q, t] of [["mosque", 0], ["halal", 2]]) {
        const d = await ambil(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=40&bounded=1&viewbox=${v}&q=${q}`, 15e3);
        if (Array.isArray(d)) {
          ok = true;
          for (const e of d) if (t === 0 ? e.type === "place_of_worship" : /restaurant|fast_food|cafe|food_court|butcher|supermarket|convenience/.test(e.type)) R.push([t && e.category === "shop" ? 3 : t, +(+e.lat).toFixed(5), +(+e.lon).toFixed(5), (e.name || "").slice(0, 70)]);
        }
        await new Promise((r2) => setTimeout(r2, 1100));
      }
      if (!ok) R = null;
      r = 8e3;
    }
    tpSbk = false;
    if (R) {
      KWS = KWS.filter((k) => jarakM2(la, lo, k.la, k.lo) > Math.min(r, k.r) * 0.4);
      KWS.push({ la, lo, r, t: Date.now(), R, penuh });
      simpanKW();
      tpNet = "siap";
    } else {
      tpNet = "gagal";
      tpSeb = Date.now() + 3 * Mn;
    }
    tpKunci = "";
    if (skrin === "tempat") lukis2(1);
  }
  const lepasMasa = (t) => {
    const m = Math.round((Date.now() - t) / Mn);
    return m < 1 ? L2("baru sahaja", "just now") : m < 60 ? L2(m + " minit lalu", m + " min ago") : m < 1440 ? L2(Math.round(m / 60) + " jam lalu", Math.round(m / 60) + " h ago") : L2(Math.round(m / 1440) + " hari lalu", Math.round(m / 1440) + " days ago");
  };
  const jrk = (m) => m < 1e3 ? Math.max(10, Math.round(m / 10) * 10) + " m" : (m / 1e3).toFixed(m < 1e4 ? 1 : 0) + " km", MATA = () => BHS === "en" ? ["N", "NE", "E", "SE", "S", "SW", "W", "NW"] : ["Utara", "Timur laut", "Timur", "Tenggara", "Selatan", "Barat daya", "Barat", "Barat laut"];
  Object.assign(I, { buku: '<path d="M12 6.500C10 5 7 4.500 3.500 5v13.500c3.500-.5 6.500 0 8.500 1.500 2-1.500 5-2 8.500-1.500V5C17 4.500 14 5 12 6.500zM12 6.500V20"/>', senarai: '<path d="m4 6.500 1.500 1.500L8 5M4 12.500 5.500 14 8 11M4 18.500 5.500 20 8 17M11.500 6.500H20M11.500 12.500H20M11.500 18.500H20"/>', langkah: '<path d="M4 20h4v-5h4v-5h4V5h4"/>', timbang: '<path d="M12 4v16M7 20h10M5 7h14M5 7l-2.500 7h5zM19 7l-2.500 7h5z"/>', peta: '<path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>', jalan: '<path d="M8 20 10.500 4M16 20 13.500 4M12 6v2M12 11v2M12 16v2"/>', hotel: '<path d="M3 19V6M3 15h18v4M21 15v-2a3 3 0 0 0-3-3h-8v5M6.500 11.500h.01"/>', kereta: '<path d="M4 16v-3l2-5.500h12L20 13v3zM4 13h16M6.500 16v2.500M17.500 16v2.500"/>', kapal: '<path d="M4 14h16l-2.500 5h-11zM12 14V4l6 7h-6M3 21.500c2 0 2-1 4.500-1s2.500 1 4.500 1 2.500-1 4.500-1 2.500 1 4.500 1"/>', terbang: '<path d="M12 3c1 0 1.500 1.500 1.500 3v3.500L21 14v2l-7.500-2v4l2.500 2v1.500L12 20.500 8 21.500V20l2.500-2v-4L3 16v-2l7.500-4.500V6c0-1.500.5-3 1.500-3z"/>', jemaah: '<circle cx="12" cy="7" r="3"/><path d="M6.500 20v-3a5.500 5.500 0 0 1 11 0v3zM4.500 11a2.200 2.200 0 1 1 1.500-3.800M2 18v-2a4 4 0 0 1 3-3.800M19.500 11A2.200 2.200 0 1 0 18 7.200M22 18v-2a4 4 0 0 0-3-3.800"/>', tanya: '<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.4-1 .9-1 1.700M12 16.500h.01"/>', bulan: '<path d="M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z"/>', balik: '<path d="M15 5l-7 7 7 7"/>', musafir: '<path d="M5 8h14v11H5zM9 8V5h6v3M9 8v11M15 8v11"/>' });
  let bab = "", cariP = "", SC = [null, null, null];
  const L1 = (x) => x[BHS === "en" ? 1 : 0], SOAL = () => [[L2("Jarak sehala ke destinasi", "One-way distance"), [L2("Bawah 81 km", "Under 81 km"), "81–90 km", L2("90 km ke atas", "90 km or more")]], [L2("Sudah keluar dari kawasan tempat tinggal?", "Have you left the area where you live?"), [L2("Belum", "Not yet"), L2("Sudah", "Yes")]], [L2("Di mana tuan sekarang?", "Where are you now?"), [L2("Dalam perjalanan", "On the way"), L2("Di destinasi, bawah 4 hari penuh", "At the destination, under 4 full days"), L2("Di destinasi, 4 hari penuh atau lebih", "At the destination, 4 full days or more")]]];
  const topik = (k, b) => `<details class="kad tk2"><summary>${L1(k.j)}</summary>${L1(k.i)}${(k.a || []).map((x) => `<figure class="arb"><p lang="ar" dir="rtl">${LF[x].ar}</p><figcaption>${BHS === "en" ? LF[x].en : LF[x].ms}</figcaption></figure>`).join("")}${k.r ? `<p class="ruj">${L2("Rujukan: ", "Source: ")}${k.r}</p>` : ""}</details>`;
  const buang = (h) => h.replace(/<[^>]+>/g, " ");
  const TEMA = [["akidah", "bintang", ["Akidah", "Creed"]], ["bersuci", "titis", ["Bersuci: wuduk, mandi, najis, haid", "Purification: wudu, ghusl, menstruation"]], ["solat", "jemaah", ["Solat, Jumaat dan jenazah", "Prayer, Friday and funerals"]], ["puasa", "bulan", ["Puasa", "Fasting"]], ["zakat", "syiling", ["Zakat", "Zakat"]], ["haji", "kaabah", ["Haji, umrah dan korban", "Hajj, umrah and sacrifice"]], ["harian", "rumah", ["Kehidupan harian: makanan, pakaian, muamalat, keluarga", "Daily life: food, dress, dealings, family"]], ["tasawuf", "hati", ["Tasawuf dan penyucian hati", "Sufism and the heart"]], ["musafir", "musafir", ["Musafir: jamak dan qasar", "Travel: joining and shortening"]]];
  Object.assign(I, { bintang: '<path d="m12 3 2.600 5.700 6.200.7-4.600 4.200 1.300 6.100L12 16.600l-5.500 3.100 1.300-6.100L3.200 9.400l6.200-.7z"/>', titis: '<path d="M12 3.500c3.500 4.500 6 7.300 6 10.500a6 6 0 0 1-12 0c0-3.200 2.500-6 6-10.500zM9.500 14.500a2.500 2.500 0 0 0 2 2.300"/>', syiling: '<ellipse cx="12" cy="6.500" rx="7" ry="3"/><path d="M5 6.500v5.500c0 1.700 3.100 3 7 3s7-1.300 7-3V6.500M5 12v5.500c0 1.700 3.100 3 7 3s7-1.300 7-3V12"/>', kaabah: '<path d="m4 7.500 8-3.500 8 3.500v10L12 21l-8-3.500zM4 7.500l8 3.500 8-3.500M12 11v10M4 11l8 3.500 8-3.500"/>', rumah: '<path d="m3.500 11 8.500-7 8.500 7M6 9.500V20h12V9.500M10 20v-5.500h4V20"/>', hati: '<path d="M12 20s-8-5-8-10.800A4.200 4.200 0 0 1 12 7a4.200 4.200 0 0 1 8 2.200C20 15 12 20 12 20z"/>' });
  let FA = null, FAg = 0, IDX = null, hadP = 25;
  const bersih = (s) => " " + nf(s).replace(/[‘’'`ʿʾ]/g, "").replace(/[^a-z0-9%]+/g, " ").trim() + " ";
  const SAMA = ["zuhur zohor zuhor dhuhr", "isyak isya isha", "subuh fajr", "asar asr", "dhuha duha|solat dhuha", "tahajjud tahajud", "witir witr", "fiqh fiqah fikah", "telekung mukena", "lampin pampers diaper", "gigi tooth teeth", "plaster balutan simen bandage", "mekap makeup kosmetik", "kutek|cat kuku", "pewarna dye|warna rambut", "tandas jamban toilet", "masjid mosque surau", "khusyuk khusyu kusyuk", "aqiqah akikah", "wuduk wudhu wudu wudhuk ablution|air sembahyang", "solat sembahyang solah salat prayer semayang", "haid haidh menstruation period uzur|datang bulan|datang haid", "mandi ghusl|hadas besar|mandi wajib|mandi junub", "junub janabah", "tayamum tayammum", "puasa fasting saum", "qada qadha kadha ganti", "qasar qasr shortening|solat pendek", "jamak jama joining", "musafir travel traveller perjalanan", "kiblat qibla", "najis impurity", "aurat awrah", "imam", "makmum follower", "masbuk masbuq|terlewat jemaah", "jumaat friday jumat", "jenazah mayat mayit funeral|si mati", "kafan shroud", "kubur grave pusara", "zakat", "fitrah", "fidyah", "kafarah kaffarah expiation", "haji hajj", "umrah umra", "korban qurban sacrifice", "niat intention", "waswas|was was", "ragu syak doubt", "darah blood", "nifas postnatal|lepas bersalin", "istihadah istihadhah", "kencing urine", "kentut wind angin", "mani semen", "anjing dog", "babi khinzir pig", "kucing cat", "batal invalidate terbatal", "kerusi chair", "kapal terbang pesawat flight plane aeroplane", "telefon handphone phone henset", "quran mushaf koran", "suntikan injection cucuk jarum", "ubat medicine", "sakit sick illness pesakit", "hamil mengandung pregnant|ibu mengandung", "menyusu breastfeeding", "isteri wife", "suami husband", "talak cerai divorce", "nikah kahwin marriage", "riba faedah interest", "hutang loan debt", "insurans insurance takaful", "emas gold", "taubat repentance tawbah", "riya riak ria|menunjuk nunjuk", "takabur sombong ego kibr", "hasad dengki envy", "umpat mengumpat ghibah backbiting", "zikir dhikr wirid", "tawassul tawasul", "bomoh dukun", "tuhan allah", "akidah aqidah creed iman", "syirik shirk", "qunut", "sahwi|sujud lupa", "fatihah alfatihah|al fatihah", "tahiyat tahiyyat tasyahud", "rukuk ruku bowing", "sujud prostration", "azan adhan", "khutbah sermon", "hotel", "kereta car", "bas bus", "kapal ship", "anak child kanak budak bayi", "wanita perempuan woman", "lelaki man", "tatu tattoo", "rokok vape smoking", "makan makanan food eat", "minum drink", "tidur sleep", "lupa terlupa forget", "tertinggal missed luput"].map((g) => g.split("|").flatMap((x, i) => i ? [x] : x.split(" ")));
  const HENTI = new Set("apa apakah ada adakah hukum hukumnya boleh bolehkah ke kah saya aku kami kita yang di dengan untuk dan atau jika kalau bila bilakah macam mana bagaimana bagaimanakah cara itu ini adalah ialah pada dalam sah tak tidak perlu wajib kena nak mahu kenapa mengapa siapa berapa is it the a an to of in on for can i my do does what how when if must need are be and or with".split(" "));
  const akar = (w) => w.length > 6 ? w.replace(/(kah|lah|nya)$/, "") : w, ada = (t, w) => w.length > 3 ? t.includes(w) : t.includes(" " + w + " ");
  let KATA = null;
  const jauh = (a, b) => {
    if (Math.abs(a.length - b.length) > 2) return 9;
    let p = [...Array(b.length + 1).keys()];
    for (let i = 1; i <= a.length; i++) {
      const q = [i];
      for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1]));
      p = q;
    }
    return p[b.length];
  };
  const FRASA = SAMA.flatMap((g) => g.filter((x) => x.includes(" ")).map((x) => [x, g.find((y) => !y.includes(" "))])).sort((a, b) => b[0].length - a[0].length);
  const LBL = { h: ["Hukum muktamad mazhab Syafi'i", "The relied-upon Shafi'i ruling"], s: ["Sekurang-kurangnya", "The minimum"], p: ["Yang sempurna", "The complete way"], c: ["Catatan", "Note"], q: ["Pandangan lain dalam mazhab Syafi'i", "Other views within the Shafi'i school"], m: ["Mazhab lain", "Other schools"] };
  const selamat = (u) => /^https:\/\//.test(u || "") ? esc(u) : "";
  const pautV = (v) => (v || []).filter((x) => selamat(x[1])).map((x) => `<a href="${selamat(x[1])}" target="_blank" rel="noopener">${L2("Lihat", "View")} ${esc(x[0])}</a>`).join("");
  const isiLama = (k) => L1(k.i) + (k.a || []).map((x) => `<figure class="arb"><p lang="ar" dir="rtl">${LF[x].ar}</p><figcaption>${BHS === "en" ? LF[x].en : LF[x].ms}</figcaption></figure>`).join("") + (k.r ? `<p class="ruj">${L2("Rujukan: ", "Source: ")}${k.r}${pautV((window.FARDUMV || {})[k.j[0]])}</p>` : "");
  let KD = [];
  const kadR = (r, tunjuk) => {
    KD.push(r);
    return `<details class="kad tk2" data-k="${KD.length - 1}"><summary><span>${tunjuk ? `<small>${L1(r.b.t)}</small>` : ""}${L1(r.k.j)}</span></summary></details>`;
  };
  A.addEventListener("toggle", (e) => {
    const d = e.target;
    if (d.open && d.dataset && d.dataset.k != null && !d.dataset.ada) {
      d.dataset.ada = 1;
      d.insertAdjacentHTML("beforeend", isiKad2(KD[+d.dataset.k]));
    }
  }, true);
  const KUNCI = () => BHS === "en" ? ["wudu", "prayer", "menstruation", "fasting", "chair", "qasr", "doubt", "debt"] : ["wuduk", "solat", "haid", "puasa", "waswas", "kerusi", "qasar", "masbuk", "hutang", "riya"];
  const temaK = () => bab.startsWith("t-") ? bab.slice(2) : "";
  const butang = (id, i, t, n) => `<button data-p="${id}">${ik(i, 26)}<span>${t}${n ? `<small>${n}</small>` : ""}</span></button>`;
  const kotakCari = () => `<input id="cp" type="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" aria-label="${L2("Cari masalah agama", "Search the guide")}" placeholder="${L2("Cari: wuduk, haid, kerusi, hotel…", "Search: wudu, period, chair, hotel…")}" value="${esc(cariP)}">`;
  const menuU = () => hasilP2() || `<div class="kunci">${KUNCI().map((x) => `<button data-q="${x}">${x}</button>`).join("")}</div>${FA || !FAg ? "" : `<p class="kcl">${L2("Panduan sedang dimuatkan…", "Loading the guide…")}</p>`}<div class="mn">${TEMA.map(([id, i, t]) => {
    const X = semuaKad2().filter((r) => r.b.b === id);
    return butang("t-" + id, i, L1(t), X.length ? `${X.filter((r) => r.qa).length} ${L2("soal jawab", "Q&A")}` : "");
  }).join("")}</div><p class="ruj">${L2("Panduan fiqah di sini merujuk kitab al-Risalah al-Jami'ah dan kitab-kitab lain, berdasarkan hukum muktamad mazhab Syafi'i. Hukum utama setiap kad disemak pada imbasan kitab atau dokumen rasmi yang dipautkan; butiran yang belum disemak begitu ditanda pada kadnya. Nasihat praktikal ialah penerangan umum. Panduan ini membantu, bukan menggantikan, pengajian bertalaqqi dengan guru.", "The fiqh guides here refer to al-Risalah al-Jami'ah and other books, based on the relied-upon rulings of the Shafi'i school. The main ruling on every card was checked against the linked book scan or official document; details not yet checked that way are marked on their card. Practical tips are general explanation. This guide supports, and does not replace, learning with a teacher.")}</p>`;
  const menuP = () => {
    const g = (s) => `<div class="mn">${PD.filter((b) => !!b.s === s).map((b) => `<button data-p="${b.id}">${ik(b.ik, 26)}<span>${L1(b.t).replace(/^(Soal jawab|Q&A): |, (langkah|step).*$/g, "")}</span></button>`).join("")}</div>`;
    return `<div class="kad"><b>${L2("Semak cepat: bolehkah saya jamak dan qasar?", "Quick check: may I join and shorten?")}</b>${SOAL().map(([t, o], i) => `<p class="kcl">${t}</p><div class="tri ${o.length === 2 ? "dua" : ""}">${o.map((x, j) => `<button data-c="${i},${j}" aria-pressed="${SC[i] === j}">${x}</button>`).join("")}</div>`).join("")}<p class="st besar2 ${jawabSC2()[0]}" aria-live="polite">${jawabSC2()[1]}</p></div><h3>${L2("Panduan", "Guide")}</h3>${g(false)}<h3>${L2("Soal jawab", "Questions and answers")}</h3>${g(true)}${(FA || []).filter((b) => b.b === "musafir").map((b) => `<div class="mn">${butang(b.id, "tanya", L1(b.t), b.k.length + " " + L2("soalan", "questions"))}</div>`).join("")}`;
  };
  const indukP = () => !bab ? "" : bab.startsWith("t-") ? "" : bab === "t-musafir" ? "" : "t-" + ((FA || []).find((b) => b.id === bab) || { b: "musafir" }).b;
  const kepala = (t) => `<button class="blk" data-p="${indukP()}">${ik("balik", 22)}${indukP() ? L1(TEMA.find((x) => "t-" + x[0] === indukP())[2]) : L2("Semua panduan", "All guides")}</button><h2>${t}</h2>`;
  const NASIHAT = () => `<p class="kcl">${L2("Bagi keadaan yang khusus, rujuk pejabat mufti negeri tuan.", "For a particular situation, consult your state mufti's office.")}</p>`;
  const menuT = () => {
    const h = hasilP2();
    if (h) return h;
    const t = temaK();
    if (t === "musafir") return menuP();
    const X = (FA || []).filter((b) => b.b === t), g = (q, j, i) => {
      const Y = X.filter((b) => /^sj/.test(b.id) === q);
      return Y.length ? `<h3>${j}</h3><div class="mn">${Y.map((b) => butang(b.id, i, L1(b.t).replace(/^(Soal jawab|Q&A:?) ?/, "").replace(/^./, (c) => c.toUpperCase()), b.k.length + " " + (q ? L2("soalan", "questions") : L2("masalah", "topics")))).join("")}</div>` : "";
    };
    return (FA ? "" : `<p class="kcl">${L2("Panduan sedang dimuatkan…", "Loading the guide…")}</p>`) + g(true, L2("Soal jawab", "Questions and answers"), "tanya") + g(false, L2("Panduan bab demi bab", "Chapter by chapter"), "buku");
  };
  const isiMP = () => {
    $("#mp").innerHTML = temaK() ? menuT() : menuU();
  };
  const mula = () => `<div class="mula"><div class="kad"><div class="tri dua"><button data-g="ms" aria-pressed="${BHS === "ms"}">Melayu</button><button data-g="en" aria-pressed="${BHS === "en"}">English</button></div><h2>Selamat datang</h2><p>Aplikasi ini memerlukan dua kebenaran untuk berfungsi dengan baik.</p><p><b>Lokasi</b> untuk mengira waktu dan arah kiblat di mana sahaja tuan berada. GPS tidak memerlukan internet. Waktu dan kiblat dikira dalam telefon. Untuk mengesan masjid dan makanan halal terkini, kedudukan anggaran dihantar kepada OpenStreetMap; ini boleh ditutup.</p><p><b>Pemberitahuan</b> untuk azan dan peringatan.</p><button class="utama" data-a="mula">Teruskan</button><button class="tpi" data-a="mulas">Pilih bandar sendiri</button></div></div>`;
  let hantarLepas = "", widLepas = "", JD = null;
  if (WEB && !LTR) setTimeout(() => {
    const k = kalH();
    if (!k || k - Date.now() > 5 * 864e5 || !window.kemas || sessionStorage.getItem("kalT")) return;
    sessionStorage.setItem("kalT", "1");
    kemas.beri(L2("Waktu solat dalam Kalendar hampir habis", "Prayer times in Calendar are running out"), L2("Tambah 60 hari lagi supaya widget dan peringatan diteruskan.", "Add 60 more days to keep the widget and reminders going."), [[L2("Tambah", "Add"), () => pergi("widget")], [L2("Nanti", "Later")]]);
  }, 9e3);
  if (!WEB && !LTR) setTimeout(() => {
    if (!NAT || !S.siap || !window.kemas || izin()[0] || Date.now() - (+localStorage.getItem("izT") || 0) < 3 * 864e5) return;
    if (document.querySelector("#kms:not([hidden]),#kel")) return;
    localStorage.setItem("izT", Date.now());
    kemas.beri(L2("Pemberitahuan dimatikan", "Notifications are off"), L2("Hidupkan supaya azan dan makluman versi baharu sampai kepada tuan.", "Turn them on to receive the adhan and new version alerts."), [[L2("Hidupkan", "Turn on"), () => NAT.minta("notis")], [L2("Nanti", "Later")]]);
  }, 8e3);
  if (!WEB && !LTR) setTimeout(function f() {
    if (!(NAT == null ? void 0 : NAT.latar) || !S.siap || !S.auto || NAT.latar() !== "0" || !window.kemas) return;
    const [n, t] = (localStorage.getItem("ltT") || "0 0").split(" ").map(Number);
    if (n > 2 || Date.now() - t < 7 * 864e5) return;
    if (document.querySelector("#kms:not([hidden]),#kel,.mula")) {
      setTimeout(f, 5e3);
      return;
    }
    localStorage.setItem("ltT", n + 1 + " " + Date.now());
    kemas.beri(L2("Waktu solat ikut perjalanan tuan", "Prayer times that travel with you"), L2("Supaya azan dan widget bertukar zon sendiri walaupun aplikasi ditutup, pilih «Benarkan sepanjang masa» pada skrin lokasi. Lokasi dikira dalam telefon sahaja.", "To let the adhan and widget change zone by themselves while the app is closed, choose “Allow all the time” on the location screen. Location is worked out on the phone only."), [[L2("Benarkan", "Allow"), () => NAT.minta("latar")], [L2("Nanti", "Later")]]);
  }, 11e3);
  let tj;
  const jadualKemudian = () => {
    clearTimeout(tj);
    tj = setTimeout(jadualkan2, 400);
  };
  const KEL = () => [
    ["quran", L2("Al-Quran di dalam aplikasi ini", "The Quran inside this app"), L2("Mushaf 604 halaman dengan tanda waqaf, tajwid, bacaan dan tafsir. Boleh dibaca tanpa internet selepas dimuat turun sekali.", "All 604 pages with stopping marks, tajweed, recitation and commentary. Readable without internet once downloaded.")],
    ["utama", L2("Waktu solat tanpa internet", "Prayer times without internet"), L2("Di Malaysia, waktu mengikut jadual rasmi JAKIM. Di negara lain, aplikasi memakai kaedah yang sesuai dengan tempat tuan.", "In Malaysia the times follow the official JAKIM timetable. Elsewhere the app uses the method that suits your location.")],
    ["beri", L2("Azan dan peringatan ikut pilihan tuan", "Adhan and reminders your way"), WEB ? L2("Azan berbunyi semasa aplikasi terbuka. Kalendar mengingatkan tuan semasa ia ditutup.", "The adhan sounds while the app is open. Calendar reminds you while it is closed.") : L2("Pilih azan, getar atau senyap bagi setiap waktu, dan peringatan sebelum masuk waktu.", "Choose adhan, vibrate or silent for each prayer, with a reminder beforehand.")],
    ["kiblat", L2("Kiblat tanpa internet", "Qibla without internet"), L2("Guna kompas, matahari atau bulan di mana sahaja, walaupun tiada talian. Peta pula untuk semakan apabila ada internet.", "Use the compass, sun or moon anywhere, even with no connection. A map is there for checking when you are online.")],
    ["tempat", L2("Masjid dan makanan halal berdekatan", "Nearby mosques and halal food"), L2("Dikesan sendiri di tempat tuan berada. Senarai simpanan digunakan apabila tiada internet.", "Detected automatically where you are. A stored list is used when you are offline.")],
    ["buku", L2("Panduan fardu ain dengan soal jawab", "Essential Islamic knowledge, with Q&A"), L2("Akidah, bersuci, solat, puasa, zakat, haji dan tasawuf. Taip satu kata kunci dan semua yang berkaitan akan keluar, tanpa internet.", "Creed, purification, prayer, fasting, zakat, hajj and the heart. Type one keyword to see everything related, offline.")],
    ["musafir", L2("Panduan jamak dan qasar", "Guide to joining and shortening"), L2("Langkah demi langkah menurut muktamad mazhab Syafi'i, dengan pandangan lain dan soal jawab musafir.", "Step by step by the relied-upon Shafi'i view, with other views and travellers' questions.")],
    ["sulit", L2("Data yang sama pada semua peranti", "The same data on every device"), L2("Log masuk dengan Google jika mahu, dan tetapan serta simpanan al-Quran tuan mengikut ke peranti lain.", "Sign in with Google if you wish, and your settings and saved Quran readings follow you to other devices.")],
    ["tetap", L2("Mudah dan bersih", "Simple and clean"), L2("Enam reka bentuk, termasuk tiga masjid suci. Bahasa Melayu dan Inggeris, tanpa iklan. Aplikasi boleh digunakan tanpa akaun.", "Six designs, including the three sacred mosques. Malay and English, no adverts. No account is needed.")]
  ];
  const baki = () => {
    let s = Math.max(0, Math.ceil((H.nx[1] - kini2()) / 1e3));
    const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60;
    s %= 60;
    return h ? h + " jam " + m + " min" : m ? m + " min " + s + " saat" : s + " saat";
  };
  const lencana = () => {
    const s = sumber2();
    return s.z && H.h.rasmi ? "Jadual rasmi JAKIM, zon " + s.z : "Kaedah " + s.K.n;
  };
  let IL = 0, IR = 0, PRB = null;
  const bentuk = () => {
    tepi2();
    const w = innerWidth - IL - IR, h = innerHeight - IT - IB;
    return w / h > 1.08 ? "rebah" : w / h > 0.6 ? "tegak" : "";
  };
  let BTK = "";
  const pergi = (s) => {
    if (s === "quran" && qKead().siap && (!WEB || navigator.onLine || window.__qada)) {
      bukaQuran();
      return;
    }
    skrin = s;
    lukis2();
    if (s === "quran") {
      qPantau2.k = "";
      qPantau2();
    }
  };
  if (WEB && window.caches) caches.keys().then((k) => {
    window.__qada = k.some((x) => x.startsWith("app-"));
  }).catch(() => {
  });
  let an;
  A.addEventListener("click", (e) => {
    var _a2, _b, _c;
    const b = e.target.closest("button");
    if (!b) return;
    const d = b.dataset, ubah = () => {
      simpan();
      lukis2(1);
      jadualKemudian();
    };
    if (d.s) {
      if (d.s === "panduan") bab = "", cariP = "", hadP = 25;
      pergi(d.s);
      if (d.s === "tempat") {
        if (S.auto) minta2();
        kesan();
      }
    } else if (d.t) {
      tpK = d.t;
      tpHad = 30;
      tpNet = "";
      lukis2(1);
    } else if (d.p != null) {
      const lm = temaK();
      bab = d.p;
      if (lm !== temaK() && temaK()) cariP = "";
      lukis2();
    } else if (d.q) {
      cariP = d.q;
      hadP = 25;
      lukis2();
    } else if (d.a === "lagip") {
      hadP = 9999;
      isiMP();
    } else if (d.a === "luas") {
      bab = "";
      lukis2();
    } else if (d.c) {
      const [i, j] = d.c.split(",").map(Number);
      SC[i] = SC[i] === j ? null : j;
      lukis2(1);
    } else if (d.a === "lagi") {
      tpHad += 40;
      lukis2(1);
    } else if (d.a === "tnet") kesan(true);
    else if (d.a === "lgs") {
      S.langsung = S.langsung === false;
      simpan();
      lukis2(1);
      kesan();
    } else if (d.k) {
      kmod = d.k;
      lang0 = null;
      sen.kg = null;
      lukis2(1);
    } else if (d.m) {
      const [n, m] = d.m.split(",");
      S.mod[n] = m;
      ubah();
    } else if (d.h) {
      S.asar = +d.h;
      ubah();
    } else if (d.g) {
      S.bhs = BHS = d.g;
      NAT == null ? void 0 : NAT.set("bahasa", BHS);
      hantarLepas = "";
      ubah();
    } else if (d.r) {
      S.reka = d.r;
      simpan();
      jadualKemudian();
      lukis2(1);
    } else if (d.u) {
      const [n, v] = d.u.split(",");
      S.ubah = { ...S.ubah, [n]: Math.max(-30, Math.min(30, (S.ubah[n] || 0) + +v)) };
      ubah();
    } else if (d.l) {
      const r = JSON.parse(d.l);
      S.lok = { n: r[0], k: r[1], la: r[2], lo: r[3], tz: r[4] };
      if (r[5]) S.lok.z = r[5];
      S.auto = false;
      S.ubah = {};
      cari = "";
      gps = "";
      simpan();
      pergi("utama");
      jadualKemudian();
    } else if (d.z) NAT == null ? void 0 : NAT.minta(d.z);
    else if (d.v) {
      const [j, v] = d.v.split(",");
      S.az[j] = v;
      NAT == null ? void 0 : NAT.set(j === "subuh" ? "azanSubuh" : "azanBiasa", v);
      simpan();
      lukis2(1);
    } else if (d.f) NAT == null ? void 0 : NAT.pilihAudio(d.f);
    else if (d.a === "hala") {
      const L = S.lok, z = (kmod === "bulan" ? bulan : posisi)(kini2(), L.la, L.lo).az;
      lang0 = kmod;
      if (sen.giro != null) sen.kg = z - sen.giro;
      lukis2(1);
      if (sen.giro == null) putar2(z);
      const l = $(".lap", A);
      l.scrollTo({ top: 0 });
    } else if (d.a === "segar") segarkan();
    else if (d.a === "auto") {
      S.auto = !S.auto;
      gps = "";
      simpan();
      if (S.auto) minta2();
      lapor();
      lukis2(1);
    } else if (d.a === "paksa") {
      S.paksa = !S.paksa;
      NAT == null ? void 0 : NAT.set("paksa", S.paksa ? "1" : "0");
      simpan();
      lukis2(1);
    } else if (d.a === "cuba") NAT == null ? void 0 : NAT.cuba("Zuhur", "azan", tr(jam(H.h.zuhur) + " " + petang(H.h.zuhur)), S.lok.n);
    else if (d.a === "cubas") NAT == null ? void 0 : NAT.cuba("Subuh", "azan", tr(jam(H.h.subuh) + " " + petang(H.h.subuh)), S.lok.n);
    else if (d.a === "henti") NAT == null ? void 0 : NAT.henti();
    else if (d.a === "akm") window.Akaun.masuk();
    else if (d.a === "aks") window.Akaun.segerak();
    else if (d.a === "akk") window.Akaun.keluar();
    else if (d.a === "akp") {
      if (akP) {
        akP = false;
        window.Akaun.padam();
      } else {
        akP = true;
        lukis2(1);
        setTimeout(() => {
          if (akP) {
            akP = false;
            if (skrin === "tetap") lukis2(1);
          }
        }, 9e3);
      }
    } else if (d.a === "adh") hantarAduan();
    else if (d.a === "adb") {
      Aduan.buang(d.i);
      lukis2(1);
    } else if (d.a === "ics") {
      try {
        localStorage.setItem("kalH", Date.now() + 60 * 864e5);
      } catch {
      }
      NAT.kalendar();
      if (skrin === "widget") setTimeout(() => lukis2(1), 1500);
    } else if (d.a === "wpin") NAT.widgetLetak(d.i === "kecil");
    else if (d.a === "qbuka") bukaQuran();
    else if (d.a === "qmuat") {
      (_a2 = NAT == null ? void 0 : NAT.quranMuat) == null ? void 0 : _a2.call(NAT);
      $("#qst").textContent = tr("Sedang menyediakan al-Quran. Ia boleh dibuka sebentar lagi.");
      b.disabled = true;
      setTimeout(() => {
        qPantau2.k = "";
        qPantau2();
      }, 500);
    } else if (d.a === "kel") bukaKel2();
    else if (d.a === "kels") {
      S.kel = S.kel === false;
      simpan();
      lukis2(1);
    } else if (d.a === "versi") (_b = window.kemas) == null ? void 0 : _b.semak(true);
    else if (d.a === "vnotis") (_c = window.kemas) == null ? void 0 : _c.hidup();
    else if (d.a === "uji") {
      NAT == null ? void 0 : NAT.ujiPenggera(30, "Zuhur", "azan", S.lok.n);
      b.textContent = tr("Kunci skrin sekarang. Azan dalam 30 saat.");
    } else if (d.a === "mula") {
      S.siap = true;
      S.auto = true;
      simpan();
      lukis2();
      minta2();
    } else if (d.a === "mulas") {
      S.siap = true;
      S.auto = false;
      simpan();
      pergi("tetap");
      NAT == null ? void 0 : NAT.minta("notis");
    }
  });
  A.addEventListener("change", (e) => {
    if (e.target.id === "adk") {
      adK = e.target.value;
      return;
    }
    if (e.target.dataset.w) {
      S.awal[e.target.dataset.w] = +e.target.value;
      simpan();
      jadualKemudian();
    } else if (e.target.id === "kuat") {
      S.kuat = e.target.value / 100;
      NAT == null ? void 0 : NAT.set("kuat", "" + S.kuat);
      simpan();
    }
  });
  A.addEventListener("input", (e) => {
    if (e.target.id === "adx") {
      adX = e.target.value;
      return;
    }
    if (e.target.id === "adc") {
      adC = e.target.value;
      return;
    }
    if (e.target.id === "cr") {
      cari = e.target.value;
      $("#hs").innerHTML = hasilCari2();
      terjemah($("#hs"));
    } else if (e.target.id === "cp") {
      cariP = e.target.value;
      hadP = 25;
      isiMP();
    }
  });
  addEventListener("resize", saiz2);
  addEventListener("orientationchange", () => setTimeout(saiz2, 250));
  (_a = window.visualViewport) == null ? void 0 : _a.addEventListener("resize", saiz2);
  for (const v of ["online", "offline"]) addEventListener(v, () => {
    if (/kiblat|tempat/.test(skrin)) lukis2(1);
    if (v === "online" && S.siap) kesan();
  });
  if (!NAT) {
    let sr = null;
    A.addEventListener("pointerdown", (e) => {
      const d = e.target.closest("#dail");
      if (!d) return;
      const r = d.getBoundingClientRect(), c = [r.x + r.width / 2, r.y + r.height / 2];
      sr = { c, a: Math.atan2(e.clientY - c[1], e.clientX - c[0]), h: hala };
      e.preventDefault();
    });
    addEventListener("pointermove", (e) => {
      if (sr) {
        hala = (sr.h - (Math.atan2(e.clientY - sr.c[1], e.clientX - sr.c[0]) - sr.a) * 180 / Math.PI + 720) % 360;
        dailGerak2();
      }
    });
    addEventListener("pointerup", () => sr = null);
  }
  let tnd = false;
  const menaip = () => {
    const e = document.activeElement;
    return !!e && A.contains(e) && /^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName) && e.type !== "checkbox";
  };
  A.addEventListener("focusout", () => setTimeout(() => {
    if (tnd && !menaip()) {
      tnd = false;
      lukis2(1);
    }
  }, 250));
  const PL = document.createElement("div"), RD = document.createElement("div");
  let plT;
  if (!LTR) {
    PL.id = "pil";
    PL.hidden = true;
    PL.setAttribute("role", "status");
    RD.id = "rda";
    RD.setAttribute("aria-hidden", "true");
    RD.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19.500 12a7.500 7.500 0 1 1-2.300-5.400M19.500 3.500v4.200h-4.200"/></svg>';
    document.body.append(PL, RD);
  }
  let sgK = false, sgL = null, ralatN = 0;
  if (!LTR) {
    addEventListener("error", (e) => {
      if (e.message && !/ResizeObserver/.test(e.message)) ralatN++;
    });
    addEventListener("unhandledrejection", (e) => {
      if (e.reason instanceof ReferenceError || e.reason instanceof TypeError && !/fetch|network|load/i.test(e.reason.message)) ralatN++;
    });
  }
  const tunggu = (ms) => new Promise((f) => setTimeout(f, ms)), rd = (y, k) => {
    RD.style.transform = `translate(-50%,${y}px) rotate(${y * 3}deg)`;
    RD.style.opacity = Math.min(1, y / 46);
    RD.className = k || "";
  };
  async function segarkan() {
    var _a2, _b, _c, _d;
    if (sgK) return;
    sgK = true;
    rd(76, "pus");
    (_a2 = NAT == null ? void 0 : NAT.getar) == null ? void 0 : _a2.call(NAT, 15);
    const t0 = Date.now();
    try {
      if (ralatN) {
        await tunggu(350);
        muatSemula2();
        return;
      }
      await tunggu(60);
      let ada2 = null;
      const L0 = S.lt;
      ambilLatar2();
      sen.arah = sen.giro = null;
      hantarLepas = widLepas = "";
      H = hitung2();
      jadualkan2();
      if (S.siap && S.auto) {
        const p = new Promise((f) => {
          sgL = () => {
            sgL = null;
            f(1);
          };
        });
        minta2();
        ada2 = await Promise.race([p, tunggu(9e3)]);
        sgL = null;
      }
      kesan(skrin === "tempat");
      (_b = window.kemas) == null ? void 0 : _b.semak();
      (_d = (_c = window.Akaun) == null ? void 0 : _c.segerak) == null ? void 0 : _d.call(_c);
      lukisL2();
      await tunggu(Math.max(0, 700 - (Date.now() - t0)));
      const b = S.auto && S.lt > L0 && ada2 && !gps;
      pil2(b || !S.auto ? L2("Sudah disegarkan", "Refreshed") : L2("Disegarkan, tetapi lokasi belum dapat dibaca", "Refreshed, but the location could not be read"), b || !S.auto ? kataTempat() + " · " + tr(jam(kini2()) + " " + petang(kini2())) : tr(GT[gps] || GT.gagal));
    } catch (e) {
      console.error(e);
      muatSemula2();
      return;
    } finally {
      sgK = false;
      rd(0);
    }
  }
  if (!LTR) {
    let gerak2 = function(e) {
      if (!st) return;
      const y = e.touches[0].clientY - y0, x = Math.abs(e.touches[0].clientX - x0);
      if (e.touches.length > 1) {
        batal();
        return;
      }
      if (st === 1) {
        if (y < -3 || x > Math.max(8, y)) {
          st = 0;
          return;
        }
        if (y < 5) return;
        const l = $(".lap", A);
        if (l && l.scrollTop > 0) {
          st = 0;
          return;
        }
        st = 2;
      }
      if (e.cancelable) e.preventDefault();
      d = Math.max(0, Math.min(104, (y - 5) * 0.5));
      rd(d, d >= 62 ? "sdia" : "");
    }, lepas2 = function() {
      if (st === 2 && d >= 62) {
        st = 0;
        segarkan();
      } else batal();
    };
    var gerak = gerak2, lepas = lepas2;
    let y0 = 0, x0 = 0, st = 0, d = 0, sas = null;
    const batal = () => {
      if (st === 2 && !sgK) {
        RD.className = "lps";
        rd(0, "lps");
      }
      st = 0;
      d = 0;
    };
    A.addEventListener("touchstart", (e) => {
      st = 0;
      d = 0;
      if (e.touches.length !== 1 || sgK || !H || menaip() || e.target.closest("#dail,#lp,#tpp,.leaflet-container,input[type=range],textarea,select,.mula")) return;
      const l = e.target.closest(".lap") || $(".lap", A);
      if (l && l.scrollTop > 0) return;
      y0 = e.touches[0].clientY;
      x0 = e.touches[0].clientX;
      st = 1;
      if (sas) {
        sas.removeEventListener("touchmove", gerak2);
        sas.removeEventListener("touchend", lepas2);
        sas.removeEventListener("touchcancel", batal);
      }
      sas = e.target;
      sas.addEventListener("touchmove", gerak2, { passive: false });
      sas.addEventListener("touchend", lepas2);
      sas.addEventListener("touchcancel", batal);
    }, { passive: true });
  }
  const lic = (a, b, k) => a == null ? b : (a + ((b - a + 540) % 360 - 180) * k + 360) % 360;
  window.asli = {
    inset() {
      saiz2();
    },
    tiket() {
      var _a2;
      (_a2 = window.Akaun) == null ? void 0 : _a2.tiket();
    },
    akaunQuran() {
      var _a2;
      (_a2 = window.Akaun) == null ? void 0 : _a2.ambil();
    },
    ada(m, g, t) {
      sen.mag = m;
      sen.tolak = t;
      sen.adaG = g;
      dailGerak2();
    },
    arah(z, c, r) {
      sen.arah = lic(sen.arah, z, 0.22);
      sen.ralat = r;
      sen.condong = c;
      if (skrin === "tempat") anakPanah2();
      else if (kmod === "kompas") dailGerak2();
    },
    giro(z) {
      sen.giro = lic(sen.giro, z, 0.5);
      if (kmod !== "kompas" && skrin === "kiblat") dailGerak2();
    },
    medan(m, a) {
      sen.medan = m;
      sen.tepat = a;
    },
    gps(k) {
      if (k !== "cari" && sgL) sgL();
      if (k === "tamat") {
        if (gps === "cari") gps = S.lt && Date.now() - S.lt < 12e4 ? "" : "gagal";
      } else gps = k;
      if (skrin === "tetap") lukis2(1);
      if (k === "tolak" && !izin()[0]) NAT == null ? void 0 : NAT.minta("notis");
    },
    lokasi(la, lo, ac, baru, palsu) {
      if (!S.auto || !JK) return;
      const L = S.lok, m = jarakM2(L.la, L.lo, la, lo);
      S.lt = Date.now();
      const psl = sen.pos;
      if (baru) gps = "";
      if (L.auto && (m < 150 || m < ac)) {
        sen.pos = ac < 500 || !psl ? [la, lo] : psl;
        simpan();
        if (skrin === "tetap" && baru) lukisL2();
        else if (skrin === "tempat" && (!psl || jarakM2(psl[0], psl[1], la, lo) > 60)) lukisL2();
      } else {
        sen.pos = [la, lo];
        const r = pindah2(la, lo);
        if (m > 2e4) lang0 = null;
        simpan();
        lapor();
        if (r.neg || r.zon || r.nama || !r.dulu || !JD || S.lok.k !== "MY" && jarakM2(JD[0], JD[1], la, lo) > 1e3) jadualKemudian();
        if (/^(utama|bulan|tetap|tempat)$/.test(skrin) || skrin === "kiblat" && (kmod !== "peta" || m > 500)) lukisL2();
        if (r.dulu && S.siap && (r.nama || r.zon || r.neg) && !sgK) pil2(kataTempat(), r.zon || r.neg ? L2("Waktu solat dan kiblat sudah dikemas kini.", "Prayer times and qibla are updated.") : "");
      }
      if (baru && sgL) sgL();
      if (S.siap) kesan();
      if (!izin()[0] && !S.tn) {
        S.tn = 1;
        simpan();
        NAT == null ? void 0 : NAT.minta("notis");
      }
    },
    sambung() {
      var _a2, _b;
      if (!JK) return;
      ambilLatar2();
      (_a2 = window.Akaun) == null ? void 0 : _a2.tiket();
      (_b = window.Akaun) == null ? void 0 : _b.ambil();
      H = hitung2();
      hantarLepas = "";
      jadualkan2();
      lukis2(1);
      if (S.siap && S.auto && Date.now() - S.lt > 10 * Mn) minta2();
    },
    audio(j, n) {
      const k = j === "subuh" ? "subuh" : "biasa";
      if (n) {
        S.az[k] = "sendiri";
        S.nmf[k] = n;
        NAT.set(k === "subuh" ? "azanSubuh" : "azanBiasa", "sendiri");
        simpan();
      }
      lukis2(1);
      if (!n) alert(tr("Fail audio itu tidak dapat digunakan."));
    },
    balik() {
      if (tutupKel2()) return true;
      if (skrin === "panduan" && cariP && (!bab || temaK())) {
        cariP = "";
        lukis2();
        return true;
      }
      if (skrin === "panduan" && bab) {
        bab = indukP();
        lukis2();
        return true;
      }
      if (SUB.includes(skrin)) {
        pergi("tetap");
        return true;
      }
      if (skrin !== "utama") {
        pergi("utama");
        return true;
      }
      return false;
    }
  };
  const buka = (r) => {
    let x = 0, y = 0;
    return r.map((v, i) => i % 2 ? y += v : x += v);
  };
  Promise.all(["jakim", "zonpeta", "bandar", "wmm", "dunia", "negara"].map((f) => fetch(f + ".json").then((r) => r.json()))).then(([a, b, c, d, e, g]) => {
    var _a2, _b;
    JK = a;
    DN = e;
    ZP = b.map(([z, n, R]) => [z, n, R.map(buka)]);
    BD = c;
    NG_ = g.map(([k, R]) => {
      const Q = R.map(buka), B = [1e9, 1e9, -1e9, -1e9];
      for (const r of Q) for (let i = 0; i < r.length; i += 2) {
        B[0] = Math.min(B[0], r[i]);
        B[1] = Math.min(B[1], r[i + 1]);
        B[2] = Math.max(B[2], r[i]);
        B[3] = Math.max(B[3], r[i + 1]);
      }
      return [k, Q, B];
    });
    muatWMM(d);
    if (LTR) {
      const [la, lo, t] = NAT.titik().split(",").map(Number), r = pindah2(la, lo);
      S.lt = t;
      jadualkan2();
      NAT.siap(JSON.stringify({ lok: S.lok, ubah: S.ubah, t, kata: r.zon || r.neg ? kataTempat() : "", huraian: L2("Azan, waktu solat dan widget sudah mengikut tempat ini.", "The adhan, prayer times and widget now follow this place.") }));
      return;
    }
    NAT == null ? void 0 : NAT.set("bahasa", BHS);
    ambilLatar2();
    let smb = null;
    try {
      smb = JSON.parse(sessionStorage.getItem("sgr"));
      sessionStorage.removeItem("sgr");
    } catch {
    }
    if (smb && Date.now() - smb.t < 15e3) ({ skrin, bab, cariP, kmod, tpK } = smb);
    else smb = null;
    if (S.siap && /^#(akaun|aduan)$/.test(location.hash)) {
      skrin = location.hash === "#aduan" ? "aduan" : "tetap";
      history.replaceState(null, "", location.pathname);
    }
    lukis2();
    if (smb) {
      pil2(L2("Sudah disegarkan", "Refreshed"), kataTempat());
    } else mulaKel2();
    window.__buka = (k) => {
      skrin = k;
      lukis2();
    };
    (_a2 = window.Akaun) == null ? void 0 : _a2.mula({ nilai: () => NILAI(S), asal: NILAI({ ...ASAL, bhs: /^(ms|id)/i.test(navigator.language || "ms") ? "ms" : "en" }), guna: gunaNilai2, negara: () => S.lok.k, lukis: () => {
      akP = false;
      if (skrin === "tetap") lukis2(1);
    } });
    (_b = window.Aduan) == null ? void 0 : _b.mula(() => {
      if (skrin === "aduan" || skrin === "tetap") lukis2(1);
    });
    jadualkan2();
    setInterval(detik2, 1e3);
    setInterval(() => {
      if (document.hidden || skrin !== "tempat") return;
      if (S.auto && Date.now() - S.lt > 2 * Mn) minta2();
      kesan();
    }, 45e3);
    setInterval(() => {
      if (skrin === "utama") lukis2();
    }, 6e4);
    if (S.siap && S.auto && Date.now() - S.lt > 10 * Mn) minta2();
    window.__ws = { segarkan, muatSemula: muatSemula2, ralat: () => ralatN, S: () => S, set(o) {
      if ("sim" in o) sim = o.sim;
      if (o.skrin) skrin = o.skrin;
      if ("hala" in o) hala = o.hala;
      if (o.kmod) kmod = o.kmod;
      if ("bab" in o) bab = o.bab;
      if (o.tpK) tpK = o.tpK;
      if ("cariP" in o) cariP = o.cariP;
      Object.assign(S, o.S || {});
      lukis2();
    }, H: () => H, hari: hari2, jam, kenal: kenal2, negara: negara2, sumber: sumber2, jadualkan: jadualkan2, dekat, kesan, KWS: () => KWS, tpH: () => tpH, bhs(b2) {
      S.bhs = BHS = b2;
      lukis2();
    }, TINGGAL };
  }).catch((e) => {
    if (LTR) return;
    A.innerHTML = '<div style="padding:80px 30px;color:#fff"><p>Data tidak dapat dibuka. Cuba lagi; jika masih gagal, pasang semula aplikasi.</p><button style="min-height:50px;padding:0 26px;border:0;border-radius:25px;font:700 17px sans-serif" onclick="location.reload()">Cuba lagi</button></div>';
    console.error(e);
  });
}
