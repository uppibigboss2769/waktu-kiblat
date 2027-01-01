const O = (a, b, c, d, e, g) => ({ subuh: a, syuruk: b, zuhur: c, asar: d, maghrib: e, isyak: g });
const KAEDAH = {
  MY: { n: "JAKIM", p: "Jabatan Kemajuan Islam Malaysia", f: 18, i: 18, of: O(0.5, -1, 2.5, 1.5, 1.5, 1.5), tahap: "rasmi" },
  SG: { n: "MUIS", p: "Majlis Ugama Islam Singapura", f: 20, i: 18, of: O(0.5, 0.5, 1.5, 0.75, 0.5, 0.5), tahap: "uji", u: "dalam ±1 minit bagi 765 hari" },
  ID: { n: "Kemenag RI", p: "Kementerian Agama Republik Indonesia", f: 20, i: 18, of: O(2.5, -3.25, 3.5, 2.5, 3.25, 2.5), tahap: "uji", u: "dalam ±1 minit bagi 31 hari (Jakarta)" },
  TR: { n: "Diyanet", p: "Diyanet İşleri Başkanlığı", f: 18, i: 17, of: O(0, -7, 5, 4, 7, 0), tahap: "uji", u: "hingga ±2 minit bagi 369 hari (Istanbul)" },
  SA: { n: "Umm al-Qura", p: "Universiti Umm al-Qura, Makkah", f: 18.5, i: 0, iMin: 90, iRam: 120 },
  EG: { n: "Mesir", p: "Lembaga Ukur Am Mesir", f: 19.5, i: 17.5 },
  PK: { n: "Karachi", p: "Universiti Sains Islam, Karachi", f: 18, i: 18 },
  AE: { n: "UAE", p: "Kaedah Dubai (kajian Batoul Apps)", f: 18.2, i: 18.2, of: O(0, -3, 3, 1, 3, 0) },
  QA: { n: "Qatar", p: "Kaedah Qatar", f: 18, i: 0, iMin: 90 },
  KW: { n: "Kuwait", p: "Kaedah Kuwait", f: 18, i: 17.5 },
  MA: { n: "Maghribi", p: "Kaedah Maghribi", f: 19, i: 17, of: O(0, -3, 5, 0, 5, 0) },
  US: { n: "ISNA", p: "Islamic Society of North America", f: 15, i: 15 },
  XX: { n: "Rabitah", p: "Liga Dunia Islam (Muslim World League)", f: 18, i: 17 }
};
for (const [k, s] of [["EG", "SY LB LY SD PS IQ"], ["PK", "IN BD AF NP LK"], ["US", "CA"], ["SA", "YE"]]) for (const c of s.split(" ")) KAEDAH[c] = KAEDAH[k];
const SOLAT = ["subuh", "syuruk", "zuhur", "asar", "maghrib", "isyak"], NAMA = { subuh: "Subuh", syuruk: "Syuruk", zuhur: "Zuhur", asar: "Asar", maghrib: "Maghrib", isyak: "Isyak" };
const BULAN = "Januari Februari Mac April Mei Jun Julai Ogos September Oktober November Disember".split(" "), HARI = "Ahad Isnin Selasa Rabu Khamis Jumaat Sabtu".split(" "), HIJ = ["Muharam", "Safar", "Rabiulawal", "Rabiulakhir", "Jamadilawal", "Jamadilakhir", "Rejab", "Syaaban", "Ramadan", "Syawal", "Zulkaedah", "Zulhijah"];
const JENAMA = (v) => `<span class="jnm" data-n>Pelita Muslim${v ? " " + v : ""}<small>Muslim Torch</small></span>`;
const REKA = [["kubah", "Kubah Isfahan"], ["cahaya", "Cahaya Kekisi"], ["fanus", "Tanglung Kaherah"], ["nabawi", "Masjid Nabawi"], ["haram", "Masjidil Haram"], ["aqsa", "Masjid al-Aqsa"]], PETAK = (r) => !["kubah", "cahaya"].includes(r), GELAP = ["fanus", "haram"];
