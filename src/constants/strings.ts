export const UI = {
  start: 'Mulai',
  next: 'Lanjut',
  back: 'Kembali',
  continue: 'Lanjutkan',
  finish: 'Selesai!',
  perfect: 'Sempurna!',
  excellent: 'Hebat!',
  tryAgain: 'Coba Lagi!',
  reset: 'Atur Ulang',
};

export const APP = {
  title: 'Petualangan Membaca',
  chooseLevel: 'Pilih level untuk memulai petualanganmu!',
};

export const MASCOT_MESSAGES: Record<string, string> = {
  dashboard: 'Pilih level untuk memulai petualanganmu!',
  level1: 'Ketuk huruf untuk mendengar bunyinya!',
  level2: 'Pelajari vokal: A I U E O!',
  level3: 'Gabungkan suku kata jadi kata!',
  level4: 'Sekarang coba baca kata sederhana!',
};

export const LEVELS = [
  {
    id: 1,
    name: 'Alfabet',
    description: 'Belajar huruf A-Z!',
    color: 'bg-sunshine',
    position: { top: '60%', left: '20%' },
  },
  {
    id: 2,
    name: 'Vokal',
    description: 'Kenali A I U E O',
    color: 'bg-bubblegum',
    position: { top: '45%', left: '40%' },
  },
  {
    id: 3,
    name: 'Suku Kata',
    description: 'Rangkai suku kata!',
    color: 'bg-mint',
    position: { top: '30%', left: '60%' },
  },
  {
    id: 4,
    name: 'Kata Pertama',
    description: 'Baca kata sederhana!',
    color: 'bg-sky',
    position: { top: '15%', left: '75%' },
  },
];

export const LETTER_PHONICS: Record<string, string> = {
  A: 'a', B: 'be', C: 'ce', D: 'de', E: 'e', F: 'ef', G: 'ge', H: 'ha',
  I: 'i', J: 'je', K: 'ka', L: 'el', M: 'em', N: 'en', O: 'o', P: 'pe',
  Q: 'ku', R: 'er', S: 'es', T: 'te', U: 'u', V: 've', W: 'we', X: 'eks', Y: 'ya', Z: 'zet',
};

export const ALPHABET_EXAMPLES: Record<string, string> = {
  A: 'Apel', B: 'Bola', C: 'Cumi', D: 'Domba', E: 'Elang', F: 'Foto', G: 'Gajah', H: 'Rumah',
  I: 'Ikan', J: 'Jaket', K: 'Kucing', L: 'Lidah', M: 'Mobil', N: 'Nasi', O: 'Orang', P: 'Pisang',
  Q: 'Quran', R: 'Rumah', S: 'Sekolah', T: 'Topi', U: 'Ular', V: 'Vas', W: 'Waktu', X: 'Xilofon', Y: 'Yoyo', Z: 'Zebra',
};

export const VOWELS = [
  { letter: 'A', sound: 'a', color: 'bg-sunshine', example: 'Apel', word: 'apel' },
  { letter: 'I', sound: 'i', color: 'bg-purple-magic', example: 'Ikan', word: 'ikan' },
  { letter: 'U', sound: 'u', color: 'bg-bubblegum', example: 'Ular', word: 'ular' },
  { letter: 'E', sound: 'e', color: 'bg-mint', example: 'Telur', word: 'telur' },
  { letter: 'O', sound: 'o', color: 'bg-orange-pop', example: 'Orang', word: 'orang' },
];

export const SYLLABLES = [
  { parts: ['Ba', 'bi'], full: 'Babi', color: 'bg-sunshine' },
  { parts: ['Bu', 'ku'], full: 'Buku', color: 'bg-bubblegum' },
  { parts: ['Ma', 'ta'], full: 'Mata', color: 'bg-mint' },
  { parts: ['Ka', 'mi'], full: 'Kami', color: 'bg-purple-magic' },
  { parts: ['Cu', 'cu'], full: 'Cucu', color: 'bg-orange-pop' },
  { parts: ['Pa', 'pa'], full: 'Papa', color: 'bg-sky' },
];

export const FIRST_WORDS = [
  { word: 'BUDI', emoji: '👦', color: 'bg-sunshine', hint: 'Nama laki-laki' },
  { word: 'IBU', emoji: '👩', color: 'bg-bubblegum', hint: 'Ibu' },
  { word: 'BUKU', emoji: '📚', color: 'bg-mint', hint: 'Benda untuk membaca' },
  { word: 'MEJA', emoji: '🪑', color: 'bg-orange-pop', hint: 'Tempat meletakkan barang' },
  { word: 'TOPI', emoji: '🎩', color: 'bg-purple-magic', hint: 'Dipakai di kepala' },
  { word: 'KUCING', emoji: '🐱', color: 'bg-sky', hint: 'Hewan peliharaan' },
];

export const LOCALIZED = {
  alphabetTitle: 'Alfabet Seru!',
  alphabetSubtitle: 'Ketuk kartu untuk mendengar bunyi huruf',
  vowelTitle: 'Kekuatan Vokal!',
  vowelSubtitle: 'Ketuk vokal untuk mendengar bunyinya',
  syllableTitle: 'Jembatan Suku Kata!',
  syllableSubtitle: 'Ketuk bagian untuk merangkai kata',
  firstWordsTitle: 'Kata Pertama!',
  firstWordsSubtitle: 'Ketuk huruf untuk mendengarnya, lalu kata!',
  continueButton: 'Lanjutkan!',
};
