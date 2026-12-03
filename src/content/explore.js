/**
 * Kartu di bagian "Kenal lebih jauh" (halaman Tentang Saya). Urutannya = urutan tampil.
 *
 *   key          id unik
 *   kind         'download' = mengunduh CV (file diatur di CV_FILE pada src/config/site.js)
 *                'page'     = membuka halaman lain di website (isi `to`, mis. '/projects')
 *   hue          warna gradien lembut di dasar kartu (0-360: 215 biru, 255 ungu, 285 ungu kemerahan)
 *   description  teks ajakan di kartu
 *   label        tulisan di tombol
 */
export const exploreLinks = [
  {
    key: 'cv',
    kind: 'download',
    hue: 215,
    description: { id: 'Klik untuk unduh CV', en: 'Click to download my CV' },
    label: { id: 'Unduh CV', en: 'Download CV' },
  },
  {
    key: 'projects',
    kind: 'page',
    to: '/projects',
    hue: 255,
    description: { id: 'Klik untuk melihat projek saya', en: 'Click to see my projects' },
    label: { id: 'Lihat Project', en: 'View Projects' },
  },
  {
    key: 'organization',
    kind: 'page',
    to: '/organization',
    hue: 285,
    description: {
      id: 'Klik untuk melihat pengalaman organisasi',
      en: 'Click to see my organization experience',
    },
    label: { id: 'Lihat Pengalaman', en: 'View Experience' },
  },
]
