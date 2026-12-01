/* ======================================================================
   SHAKYNEE — UBAH PENGATURAN DI SINI
   - Link media sosial: isi URL milikmu (kosong = tombol demo).
   - Gambar: simpan di folder assets/ lalu ubah nama file di bawah.
   - backgroundPortrait dan backgroundLandscape boleh kosong: akan tampil
     efek simbol dan gelombang merah animasi tanpa gambar tambahan.
   ====================================================================== */
window.SHAKYNEE_CONFIG = {
  name: "Miyeya",
  welcome: "WELCOME TO MY WORLD",
  subtitle: "GAMING  •  CREATOR  •  LIVE",
  avatar:
    "https://i.ibb.co.com/wNWyY7NC/7e070386-03b8-4f83-a93e-ff5c000c1120.png",
  backgroundPortrait: "https://i.ibb.co.com/607bvtkp/sms.jpg", // contoh: "assets/background-hp.jpg"
  backgroundLandscape: "https://i.ibb.co.com/607bvtkp/sms.jpg", // contoh: "assets/background-pc.jpg"
  backgroundDarkness: 0.4, // 0 sampai 1; jika memakai gambar
  accent: "#ff7243",
  animation: {
    enabled: true,
    speed: 1.0, // 0.5 lambat, 1 normal, 2 cepat
    waveStrength: 0.5, // 0.5 kecil, 1.25 jelas, 2 besar
    symbolGap: 22, // 18 rapat, 28 lebih renggang
    symbols: "𓅭❀✺",
    opacity: 0.95,
  },
  links: [
    {
      id: "sociabuzz",
      label: "Support Me (Sociabuzz)",
      url: "https://sociabuzz.com/miyeya/tribe",
    },
    { id: "discord", label: "Discord", url: "https://discord.gg/hPj43kAZqY" },
    {
      id: "tiktok",
      label: "TikTok",
      url: "https://www.tiktok.com/@milenial.gang",
    },
  ],
};