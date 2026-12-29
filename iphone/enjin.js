if(!window.structuredClone)window.structuredClone=function(o){return JSON.parse(JSON.stringify(o))};for(var C of[Array,String])if(!C.prototype.at)Object.defineProperty(C.prototype,'at',{value:function(i){i=Math.trunc(i)||0;return this[i<0?i+this.length:i]},writable:true,configurable:true});
(function(R) {
  "use strict";
  const D = Math.PI / 180, sin = (d) => Math.sin(d * D), cos = (d) => Math.cos(d * D), tan = (d) => Math.tan(d * D), asin = (x) => Math.asin(x) / D, acos = (x) => Math.acos(x) / D, atan2 = (y, x) => Math.atan2(y, x) / D, m360 = (x) => (x % 360 + 360) % 360;
  function matahari(t) {
    const T = (t / 864e5 + 24405875e-1 + 69 / 86400 - 2451545) / 36525, L = m360(280.46646 + T * (36000.76983 + T * 3032e-7)), M = 357.52911 + T * (35999.05029 - T * 1537e-7), C = sin(M) * (1.914602 - T * (4817e-6 + T * 14e-6)) + sin(2 * M) * (0.019993 - T * 101e-6) + sin(3 * M) * 289e-6, O = 125.04 - 1934.136 * T, lam = L + C - 569e-5 - 478e-5 * sin(O), eps = 23.4392911 - T * (0.0130042 + T * (164e-9 - T * 504e-9)) + 256e-5 * cos(O), dek = asin(sin(eps) * sin(lam)), ra = m360(atan2(cos(eps) * sin(lam), cos(lam)));
    let eq = L - 57183e-7 - ra - 478e-5 * sin(O) * cos(eps);
    eq = (eq + 540) % 360 - 180;
    return { dek, eq: eq * 4 };
  }
  function posisi(t, lat, lon) {
    const s = matahari(t), min = t / 6e4 % 1440, H = (min + s.eq + 4 * lon) / 4 - 180, alt = asin(sin(lat) * sin(s.dek) + cos(lat) * cos(s.dek) * cos(H)), az = m360(atan2(-cos(s.dek) * sin(H), sin(s.dek) * cos(lat) - cos(s.dek) * sin(lat) * cos(H)));
    return { az, alt };
  }
  function asas(y, m, d, lat, lon, k, tinggi) {
    const h0 = Date.UTC(y, m - 1, d) - lon * 24e4, H = 36e5;
    function transit() {
      let t = h0 + 12 * H;
      for (let i = 0; i < 4; i++) t = h0 + 12 * H - matahari(t).eq * 6e4;
      return t;
    }
    const zuh = transit();
    function pada(altf, arah) {
      let t = zuh + arah * 6 * H;
      for (let i = 0; i < 9; i++) {
        const s = matahari(t), a = typeof altf === "function" ? altf(s.dek) : altf, c = (sin(a) - sin(lat) * sin(s.dek)) / (cos(lat) * cos(s.dek));
        if (c < -1 || c > 1 || c !== c) return NaN;
        const tr = h0 + 12 * H - s.eq * 6e4;
        t = tr + arah * acos(c) * 24e4;
      }
      return t;
    }
    const ufuk = -0.8333 - 0.0347 * Math.sqrt(Math.max(0, tinggi || 0));
    const asar = (n) => pada((dk) => Math.atan(1 / (n + Math.abs(tan(lat - dk)))) / D, 1);
    const o = {
      zuhur: zuh,
      syuruk: pada(ufuk, -1),
      maghrib: pada(k.mag ? -k.mag : ufuk, 1),
      asar: asar(k.asar || 1),
      asar2: asar(2),
      subuh: pada(-k.f, -1),
      isyak: k.iMin ? NaN : pada(-k.i, 1)
    };
    return o;
  }
  function kira(y, m, d, lat, lon, k, op) {
    op = op || {};
    let o = asas(y, m, d, lat, lon, k, op.tinggi), nota = [];
    const H = 36e5;
    if (!(o.syuruk > 0) || !(o.maghrib > 0) || !(o.asar > 0)) {
      let l = lat;
      const s = lat > 0 ? -0.5 : 0.5;
      for (let i = 0; i < 90; i++) {
        l += s;
        const z = asas(y, m, d, l, lon, k, 0);
        if (z.syuruk > 0 && z.maghrib > 0 && z.asar < z.maghrib && z.maghrib - z.syuruk < 23 * H && z.maghrib - z.syuruk > H) {
          o = Object.assign(z, { zuhur: o.zuhur });
          break;
        }
      }
      nota.push("kutub");
    }
    if (k.iMin) o.isyak = o.maghrib + (k.iRam && op.ramadan ? k.iRam : k.iMin) * 6e4;
    const malam = 24 * H - (o.maghrib - o.syuruk), r = op.latTinggi || (Math.abs(lat) >= 48 ? "tujuh" : "tengah");
    const bah = (a) => r === "tujuh" ? 1 / 7 : r === "sudut" ? a / 60 : 1 / 2;
    const f0 = o.syuruk - malam * bah(k.f);
    if (!(o.subuh >= f0)) {
      o.subuh = f0;
      nota.push("subuh");
    }
    if (!k.iMin) {
      const i0 = o.maghrib + malam * bah(k.i);
      if (!(o.isyak <= i0)) {
        o.isyak = i0;
        nota.push("isyak");
      }
    }
    const of = k.of || {}, u = op.ubah || {}, b = k.bundar || "dekat", Mn = 6e4, h = {};
    for (const n of ["subuh", "syuruk", "zuhur", "asar", "maghrib", "isyak"]) {
      let t = o[n] + (of[n] || 0) * Mn;
      t = b === "atas" && n !== "syuruk" ? Math.ceil(t / Mn) * Mn : b === "atas" ? Math.floor(t / Mn) * Mn : Math.round(t / Mn) * Mn;
      h[n] = t + (u[n] || 0) * Mn;
    }
    if (h.asar - h.zuhur < Mn) h.asar = Math.round((h.zuhur + h.maghrib) / 2 / Mn) * Mn;
    h.imsak = h.subuh - 10 * Mn;
    h.nota = nota;
    h.mentah = o;
    return h;
  }
  const BL = [[0, 0, 1, 0, 6288774], [2, 0, -1, 0, 1274027], [2, 0, 0, 0, 658314], [0, 0, 2, 0, 213618], [0, 1, 0, 0, -185116], [0, 0, 0, 2, -114332], [2, 0, -2, 0, 58793], [2, -1, -1, 0, 57066], [2, 0, 1, 0, 53322], [2, -1, 0, 0, 45758], [0, 1, -1, 0, -40923], [1, 0, 0, 0, -34720], [0, 1, 1, 0, -30383], [2, 0, 0, -2, 15327], [0, 0, 1, 2, -12528], [0, 0, 1, -2, 10980], [4, 0, -1, 0, 10675], [0, 0, 3, 0, 10034], [4, 0, -2, 0, 8548], [2, 1, -1, 0, -7888], [2, 1, 0, 0, -6766], [1, 0, -1, 0, -5163]], BB = [[0, 0, 0, 1, 5128122], [0, 0, 1, 1, 280602], [0, 0, 1, -1, 277693], [2, 0, 0, -1, 173237], [2, 0, -1, 1, 55413], [2, 0, -1, -1, 46271], [2, 0, 0, 1, 32573], [0, 0, 2, 1, 17198], [2, 0, 1, -1, 9266], [0, 0, 2, -1, 8822], [2, -1, 0, -1, 8216], [2, 0, -2, -1, 4324]];
  function bulan(t, lat, lon) {
    const T = (t / 864e5 + 24405875e-1 + 69 / 86400 - 2451545) / 36525, Lp = 218.3164477 + 481267.88123421 * T, Dd = 297.8501921 + 445267.1114034 * T, M = 357.5291092 + 35999.0502909 * T, Mp = 134.9633964 + 477198.8675055 * T, F = 93.272095 + 483202.0175233 * T;
    let l = 0, b = 0;
    for (const c of BL) l += c[4] * sin(c[0] * Dd + c[1] * M + c[2] * Mp + c[3] * F);
    for (const c of BB) b += c[4] * sin(c[0] * Dd + c[1] * M + c[2] * Mp + c[3] * F);
    const la = Lp + l / 1e6, be = b / 1e6, ep = 23.4393 - 0.013 * T, ra = atan2(sin(la) * cos(ep) - tan(be) * sin(ep), cos(la)), dk = asin(sin(be) * cos(ep) + cos(be) * sin(ep) * sin(la)), g = 280.46061837 + 360.98564736629 * (t / 864e5 + 24405875e-1 - 2451545), H = g + lon - ra;
    let alt = asin(sin(lat) * sin(dk) + cos(lat) * cos(dk) * cos(H));
    const az = m360(atan2(-cos(dk) * sin(H), sin(dk) * cos(lat) - cos(dk) * sin(lat) * cos(H)));
    alt -= 0.95 * cos(alt);
    const s = matahari(t), Hs = (t / 6e4 % 1440 + s.eq + 4 * lon) / 4 - 180;
    const el = Math.abs((la - (280.46646 + 36000.76983 * T) + 540) % 360 - 180);
    return { az, alt, terang: (1 - cos(el)) / 2 };
  }
  const KA = [21.4224779, 39.8251832];
  function geodesik(la1, lo1, la2, lo2) {
    const a = 6378137, f = 1 / 298.257223563, b = a * (1 - f), L = (lo2 - lo1) * D, U1 = Math.atan((1 - f) * tan(la1)), U2 = Math.atan((1 - f) * tan(la2)), s1 = Math.sin(U1), c1 = Math.cos(U1), s2 = Math.sin(U2), c2 = Math.cos(U2);
    let l = L, p, i = 0, sl, cl, ss, cs, sg, sa, ca, cm;
    do {
      sl = Math.sin(l);
      cl = Math.cos(l);
      ss = Math.hypot(c2 * sl, c1 * s2 - s1 * c2 * cl);
      if (!ss) return { az: 0, jarak: 0 };
      cs = s1 * s2 + c1 * c2 * cl;
      sg = Math.atan2(ss, cs);
      sa = c1 * c2 * sl / ss;
      ca = 1 - sa * sa;
      cm = ca ? cs - 2 * s1 * s2 / ca : 0;
      const C = f / 16 * ca * (4 + f * (4 - 3 * ca));
      p = l;
      l = L + (1 - C) * f * sa * (sg + C * ss * (cm + C * cs * (2 * cm * cm - 1)));
    } while (Math.abs(l - p) > 1e-12 && ++i < 200);
    if (i >= 200 || l !== l) {
      const y = sin(lo2 - lo1) * cos(la2), x = cos(la1) * sin(la2) - sin(la1) * cos(la2) * cos(lo2 - lo1), q = sin(la1) * sin(la2) + cos(la1) * cos(la2) * cos(lo2 - lo1);
      return { az: m360(atan2(y, x)), jarak: 63710088e-1 * Math.acos(Math.min(1, Math.max(-1, q))) };
    }
    const u = ca * (a * a - b * b) / (b * b), A = 1 + u / 16384 * (4096 + u * (-768 + u * (320 - 175 * u))), B = u / 1024 * (256 + u * (-128 + u * (74 - 47 * u))), ds = B * ss * (cm + B / 4 * (cs * (2 * cm * cm - 1) - B / 6 * cm * (4 * ss * ss - 3) * (4 * cm * cm - 3)));
    return { az: m360(Math.atan2(c2 * Math.sin(l), c1 * s2 - s1 * c2 * Math.cos(l)) / D), jarak: b * A * (sg - ds) };
  }
  const kiblat = (lat, lon) => geodesik(lat, lon, KA[0], KA[1]);
  function saatKiblat(t0, lat, lon) {
    const q = kiblat(lat, lon).az, has = [];
    for (const [jenis, sas] of [["matahari", q], ["bayang", m360(q + 180)]]) {
      const f = (t) => {
        let x = posisi(t, lat, lon).az - sas;
        return (x + 540) % 360 - 180;
      };
      let p = f(t0);
      for (let t = t0; t < t0 + 864e5; t += 24e4) {
        const n = f(t + 24e4);
        if (p * n <= 0 && Math.abs(p - n) < 60) {
          let a = t, b = t + 24e4;
          for (let i = 0; i < 24; i++) {
            const c = (a + b) / 2;
            f(a) * f(c) <= 0 ? b = c : a = c;
          }
          const alt = posisi(a, lat, lon).alt;
          if (alt > 4 && alt < 86) has.push({ jenis, t: a, alt });
        }
        p = n;
      }
    }
    return has.sort((a, b) => a.t - b.t);
  }
  let W = null;
  function muatWMM(a) {
    W = a;
  }
  function deklinasi(lat, lon, tahun, altKm) {
    if (!W) return 0;
    const dt = tahun - 2025, a = 6378.137, f = 1 / 298.257223563, e2 = f * (2 - f), re = 6371.2, rc = a / Math.sqrt(1 - e2 * sin(lat) ** 2), hk = altKm || 0, p = (rc + hk) * cos(lat), z = (rc * (1 - e2) + hk) * sin(lat), r = Math.hypot(p, z), ps = asin(z / r);
    const N = 12, x = sin(ps), cx = Math.max(1e-10, cos(ps)), P = {}, dP = {}, K = (n, m) => n * 20 + m;
    P[K(0, 0)] = 1;
    dP[K(0, 0)] = 0;
    for (let n = 1; n <= N; n++) for (let m = 0; m <= n; m++) {
      let v, w;
      if (n === m) {
        const s = n === 1 ? 1 : Math.sqrt((2 * n - 1) / (2 * n));
        v = s * cx * P[K(n - 1, m - 1)];
        w = s * (cx * dP[K(n - 1, m - 1)] - x * P[K(n - 1, m - 1)]);
      } else {
        const s = Math.sqrt(n * n - m * m), q = n - 1 > m || n - 1 === m ? 1 : 0, g = Math.sqrt((n - 1) * (n - 1) - m * m);
        const P1 = P[K(n - 1, m)], P2 = n - 2 >= m ? P[K(n - 2, m)] : 0, d1 = dP[K(n - 1, m)], d2 = n - 2 >= m ? dP[K(n - 2, m)] : 0;
        v = ((2 * n - 1) * x * P1 - g * P2) / s;
        w = ((2 * n - 1) * (x * d1 + cx * P1) - g * d2) / s;
      }
      P[K(n, m)] = v;
      dP[K(n, m)] = w;
    }
    let X = 0, Y = 0, Z = 0;
    for (const [n, m, g, h, gt, ht] of W) {
      const G = g + gt * dt, H = h + ht * dt, q = Math.pow(re / r, n + 2), c = cos(m * lon), s = sin(m * lon);
      X -= q * (G * c + H * s) * dP[K(n, m)];
      Y += q * m * (G * s - H * c) * P[K(n, m)] / cx;
      Z -= q * (n + 1) * (G * c + H * s) * P[K(n, m)];
    }
    const dl = ps - lat, Xg = X * cos(dl) - Z * sin(dl);
    return atan2(Y, Xg);
  }
  R.Enjin = { matahari, posisi, bulan, kira, kiblat, geodesik, saatKiblat, muatWMM, deklinasi };
})(typeof module !== "undefined" ? module.exports : window);
