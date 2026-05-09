// Bank soal Kuis Edukasi Anak.
// Struktur: questions[kategori][tingkat] = [{ q, options: [a,b,c,d], answer: 0..3, explain? }]
// Semua jawaban telah diverifikasi manual. Indeks `answer` menunjuk ke opsi
// yang benar (0 = opsi pertama).

export const categories = ['matematika', 'bahasa', 'ipa'];
export const levels = ['mudah', 'sedang', 'sulit'];

export const QUESTIONS_PER_ROUND = 10;
export const TIME_PER_QUESTION = 15;

export const questions = {
  matematika: {
    mudah: [
      { q: '2 + 3 = ?', options: ['4', '5', '6', '7'], answer: 1 },
      { q: '7 + 1 = ?', options: ['7', '8', '9', '10'], answer: 1 },
      { q: '9 - 4 = ?', options: ['3', '4', '5', '6'], answer: 2 },
      { q: '6 + 2 = ?', options: ['6', '7', '8', '9'], answer: 2 },
      { q: '10 - 7 = ?', options: ['2', '3', '4', '5'], answer: 1 },
      { q: '5 + 5 = ?', options: ['8', '9', '10', '11'], answer: 2 },
      { q: '8 - 3 = ?', options: ['4', '5', '6', '7'], answer: 1 },
      { q: '4 + 4 = ?', options: ['6', '7', '8', '9'], answer: 2 },
      { q: '3 + 6 = ?', options: ['7', '8', '9', '10'], answer: 2 },
      { q: '9 - 2 = ?', options: ['5', '6', '7', '8'], answer: 2 },
      { q: '1 + 7 = ?', options: ['6', '7', '8', '9'], answer: 2 },
      { q: '10 - 5 = ?', options: ['3', '4', '5', '6'], answer: 2 }
    ],
    sedang: [
      { q: '6 x 4 = ?', options: ['18', '20', '24', '28'], answer: 2 },
      { q: '7 x 8 = ?', options: ['54', '56', '64', '72'], answer: 1 },
      { q: '45 : 5 = ?', options: ['6', '7', '8', '9'], answer: 3 },
      { q: '9 x 6 = ?', options: ['48', '54', '56', '63'], answer: 1 },
      { q: '72 : 8 = ?', options: ['7', '8', '9', '10'], answer: 2 },
      { q: 'Pecahan 1/2 sama dengan ...', options: ['0,25', '0,5', '0,75', '1,5'], answer: 1 },
      { q: '3/4 + 1/4 = ?', options: ['1/2', '3/4', '1', '2'], answer: 2 },
      { q: 'Berapa 1/4 dari 20?', options: ['4', '5', '6', '10'], answer: 1 },
      { q: '12 x 5 = ?', options: ['55', '60', '65', '70'], answer: 1 },
      { q: '100 : 4 = ?', options: ['20', '24', '25', '30'], answer: 2 },
      { q: '2/3 lebih besar daripada ...', options: ['3/4', '5/6', '1/2', '4/5'], answer: 2 },
      { q: '8 x 7 = ?', options: ['48', '54', '56', '64'], answer: 2 }
    ],
    sulit: [
      {
        q: 'Budi membeli 3 pak pensil. Setiap pak berisi 12 pensil. Berapa total pensil Budi?',
        options: ['24', '30', '36', '40'],
        answer: 2
      },
      {
        q: 'Sebuah persegi memiliki sisi 7 cm. Berapa keliling persegi tersebut?',
        options: ['14 cm', '21 cm', '28 cm', '49 cm'],
        answer: 2
      },
      {
        q: 'Sebuah persegi panjang panjangnya 8 cm dan lebarnya 5 cm. Berapa luasnya?',
        options: ['13 cm\u00b2', '26 cm\u00b2', '40 cm\u00b2', '45 cm\u00b2'],
        answer: 2
      },
      {
        q: 'KPK dari 4 dan 6 adalah ...',
        options: ['8', '12', '18', '24'],
        answer: 1
      },
      {
        q: 'FPB dari 12 dan 18 adalah ...',
        options: ['2', '3', '6', '9'],
        answer: 2
      },
      {
        q: 'Ibu punya 24 kue, dibagi rata ke 6 anak. Setiap anak mendapat ... kue.',
        options: ['3', '4', '5', '6'],
        answer: 1
      },
      {
        q: 'Ayah berangkat pukul 07.15 dan sampai kantor pukul 08.00. Lama perjalanan ayah adalah ...',
        options: ['30 menit', '45 menit', '55 menit', '1 jam'],
        answer: 1
      },
      {
        q: 'Luas sebuah segitiga dengan alas 10 cm dan tinggi 6 cm adalah ...',
        options: ['16 cm\u00b2', '30 cm\u00b2', '60 cm\u00b2', '16 cm'],
        answer: 1
      },
      {
        q: 'Rina membeli buku seharga Rp 8.500 dan membayar dengan uang Rp 10.000. Kembalian Rina adalah ...',
        options: ['Rp 1.000', 'Rp 1.500', 'Rp 2.000', 'Rp 2.500'],
        answer: 1
      },
      {
        q: 'Sebuah mobil menempuh 120 km dalam 2 jam. Kecepatan rata-ratanya adalah ...',
        options: ['40 km/jam', '50 km/jam', '60 km/jam', '80 km/jam'],
        answer: 2
      },
      {
        q: 'KPK dari 6 dan 9 adalah ...',
        options: ['12', '15', '18', '27'],
        answer: 2
      },
      {
        q: 'Keliling persegi panjang dengan panjang 9 cm dan lebar 4 cm adalah ...',
        options: ['13 cm', '18 cm', '26 cm', '36 cm'],
        answer: 2
      }
    ]
  },

  bahasa: {
    mudah: [
      { q: 'Lawan kata dari "besar" adalah ...', options: ['luas', 'kecil', 'tinggi', 'panjang'], answer: 1 },
      { q: 'Lawan kata dari "panjang" adalah ...', options: ['lebar', 'pendek', 'tinggi', 'jauh'], answer: 1 },
      { q: 'Sinonim dari "pintar" adalah ...', options: ['bodoh', 'cantik', 'cerdas', 'rajin'], answer: 2 },
      { q: 'Lawan kata dari "rajin" adalah ...', options: ['giat', 'malas', 'pintar', 'baik'], answer: 1 },
      { q: 'Sinonim dari "gembira" adalah ...', options: ['sedih', 'senang', 'marah', 'takut'], answer: 1 },
      { q: 'Lawan kata dari "siang" adalah ...', options: ['pagi', 'sore', 'malam', 'terang'], answer: 2 },
      { q: 'Sinonim dari "cepat" adalah ...', options: ['lambat', 'pelan', 'kencang', 'berat'], answer: 2 },
      { q: 'Lawan kata dari "tinggi" adalah ...', options: ['rendah', 'besar', 'lebar', 'luas'], answer: 0 },
      { q: 'Lawan kata dari "kaya" adalah ...', options: ['hemat', 'miskin', 'boros', 'rajin'], answer: 1 },
      { q: 'Sinonim dari "indah" adalah ...', options: ['buruk', 'kotor', 'cantik', 'susah'], answer: 2 },
      { q: 'Lawan kata dari "terang" adalah ...', options: ['silau', 'gelap', 'cerah', 'panas'], answer: 1 },
      { q: 'Sinonim dari "bohong" adalah ...', options: ['jujur', 'benar', 'dusta', 'terbuka'], answer: 2 }
    ],
    sedang: [
      {
        q: 'Kalimat yang menyatakan perintah disebut kalimat ...',
        options: ['tanya', 'berita', 'perintah', 'seru'],
        answer: 2
      },
      {
        q: 'Tanda baca yang tepat untuk kalimat tanya adalah ...',
        options: ['.', ',', '?', '!'],
        answer: 2
      },
      {
        q: 'Arti kata "gigih" adalah ...',
        options: ['malas', 'pantang menyerah', 'pelit', 'sombong'],
        answer: 1
      },
      {
        q: '"Ayah membaca koran di teras." Kalimat di atas termasuk kalimat ...',
        options: ['tanya', 'perintah', 'berita', 'seru'],
        answer: 2
      },
      {
        q: 'Tanda baca yang tepat di akhir kalimat perintah "Tutup pintu itu" adalah ...',
        options: ['.', '?', '!', ','],
        answer: 2
      },
      {
        q: 'Arti kata "rukun" adalah ...',
        options: ['bertengkar', 'damai dan bersatu', 'ramai', 'sepi'],
        answer: 1
      },
      {
        q: 'Tokoh utama dalam sebuah cerita disebut ...',
        options: ['latar', 'amanat', 'tokoh protagonis', 'alur'],
        answer: 2
      },
      {
        q: 'Pesan yang ingin disampaikan penulis dalam cerita disebut ...',
        options: ['tema', 'alur', 'amanat', 'latar'],
        answer: 2
      },
      {
        q: 'Kata "buku-buku" merupakan contoh kata ...',
        options: ['ulang', 'depan', 'sambung', 'ganti'],
        answer: 0
      },
      {
        q: 'Lawan kata dari "mengurangi" adalah ...',
        options: ['menambah', 'membagi', 'mengali', 'menyamai'],
        answer: 0
      },
      {
        q: 'Kata tanya yang tepat untuk menanyakan tempat adalah ...',
        options: ['siapa', 'kapan', 'di mana', 'mengapa'],
        answer: 2
      },
      {
        q: 'Arti kata "ramah" adalah ...',
        options: ['galak', 'baik dan sopan', 'pemalu', 'cuek'],
        answer: 1
      }
    ],
    sulit: [
      {
        q: 'Arti peribahasa "Air tenang menghanyutkan" adalah ...',
        options: [
          'Orang kaya biasanya pendiam',
          'Orang yang pendiam sering memiliki ilmu atau kemampuan tinggi',
          'Air yang dalam tidak bergerak',
          'Orang sombong mudah dikenali'
        ],
        answer: 1
      },
      {
        q: 'Peribahasa "Tong kosong nyaring bunyinya" artinya ...',
        options: [
          'Orang yang banyak bicara biasanya sedikit ilmunya',
          'Tong yang kosong mudah dipindahkan',
          'Orang pendiam pasti pintar',
          'Suara tong itu keras'
        ],
        answer: 0
      },
      {
        q: 'Kalimat "Wajahnya bagaikan bulan purnama" menggunakan majas ...',
        options: ['personifikasi', 'simile/perumpamaan', 'hiperbola', 'metafora'],
        answer: 1
      },
      {
        q: 'Majas yang menggambarkan benda mati seolah hidup disebut ...',
        options: ['hiperbola', 'metafora', 'personifikasi', 'litotes'],
        answer: 2
      },
      {
        q: 'Pola kalimat "Adik membaca buku di kamar" adalah ...',
        options: ['S-P', 'S-P-O', 'S-P-K', 'S-P-O-K'],
        answer: 3
      },
      {
        q: 'Pola kalimat "Ibu memasak nasi" adalah ...',
        options: ['S-P', 'S-P-O', 'S-P-K', 'S-P-O-K'],
        answer: 1
      },
      {
        q: 'Peribahasa "Bagai pinang dibelah dua" berarti ...',
        options: [
          'Sangat mirip',
          'Sangat berbeda',
          'Mudah dibagi',
          'Keras kepala'
        ],
        answer: 0
      },
      {
        q: 'Kalimat "Suaranya menggelegar memecah langit" menggunakan majas ...',
        options: ['litotes', 'hiperbola', 'ironi', 'metafora'],
        answer: 1
      },
      {
        q: 'Sinonim kata "musyawarah" adalah ...',
        options: ['bertengkar', 'berunding', 'berbisik', 'bercerita'],
        answer: 1
      },
      {
        q: 'Arti peribahasa "Sedia payung sebelum hujan" adalah ...',
        options: [
          'Selalu membawa payung',
          'Bersiap-siap sebelum kesulitan datang',
          'Hujan datang tiba-tiba',
          'Hindari hujan dengan payung'
        ],
        answer: 1
      },
      {
        q: '"Rumahku istanaku" merupakan contoh majas ...',
        options: ['metafora', 'personifikasi', 'hiperbola', 'ironi'],
        answer: 0
      },
      {
        q: 'Peribahasa "Di mana bumi dipijak, di situ langit dijunjung" artinya ...',
        options: [
          'Harus menghormati adat tempat kita tinggal',
          'Langit selalu di atas bumi',
          'Bumi lebih rendah dari langit',
          'Tempat tinggal selalu berubah'
        ],
        answer: 0
      }
    ]
  },

  ipa: {
    mudah: [
      { q: 'Alat indra untuk melihat adalah ...', options: ['telinga', 'mata', 'hidung', 'lidah'], answer: 1 },
      { q: 'Alat indra untuk mendengar adalah ...', options: ['mata', 'telinga', 'kulit', 'lidah'], answer: 1 },
      { q: 'Alat indra untuk mencium bau adalah ...', options: ['lidah', 'hidung', 'mata', 'kulit'], answer: 1 },
      { q: 'Hewan yang hidup di air adalah ...', options: ['sapi', 'ayam', 'ikan', 'kucing'], answer: 2 },
      { q: 'Bagian tumbuhan yang menyerap air dari tanah adalah ...', options: ['daun', 'bunga', 'akar', 'batang'], answer: 2 },
      { q: 'Hewan berikut yang bisa terbang adalah ...', options: ['ikan', 'burung', 'sapi', 'kucing'], answer: 1 },
      { q: 'Alat indra peraba adalah ...', options: ['kulit', 'mata', 'telinga', 'hidung'], answer: 0 },
      { q: 'Kita bernapas menggunakan ...', options: ['jantung', 'paru-paru', 'lambung', 'ginjal'], answer: 1 },
      { q: 'Tumbuhan memerlukan ... untuk tumbuh.', options: ['cahaya matahari', 'listrik', 'es', 'batu'], answer: 0 },
      { q: 'Hewan yang memiliki empat kaki adalah ...', options: ['burung', 'ular', 'kucing', 'ikan'], answer: 2 },
      { q: 'Lidah digunakan untuk merasakan ...', options: ['warna', 'suara', 'rasa', 'bau'], answer: 2 },
      { q: 'Bagian tumbuhan yang biasanya berwarna hijau dan berfungsi membuat makanan adalah ...', options: ['akar', 'batang', 'daun', 'buah'], answer: 2 }
    ],
    sedang: [
      {
        q: 'Hubungan makan dan dimakan antar makhluk hidup disebut ...',
        options: ['rantai makanan', 'simbiosis', 'fotosintesis', 'ekosistem'],
        answer: 0
      },
      {
        q: 'Proses air di bumi yang berulang terus menerus disebut ...',
        options: ['siklus air', 'rotasi bumi', 'gravitasi', 'evolusi'],
        answer: 0
      },
      {
        q: 'Air berubah menjadi uap karena proses ...',
        options: ['pembekuan', 'penguapan', 'pengembunan', 'pencairan'],
        answer: 1
      },
      {
        q: 'Uap air di udara yang mendingin dan menjadi awan adalah proses ...',
        options: ['pengembunan', 'penguapan', 'pembekuan', 'peleburan'],
        answer: 0
      },
      {
        q: 'Gaya yang menarik benda ke bawah disebut ...',
        options: ['gaya otot', 'gaya gesek', 'gaya gravitasi', 'gaya pegas'],
        answer: 2
      },
      {
        q: 'Gaya yang menghambat gerakan ketika dua permukaan bersentuhan disebut ...',
        options: ['gaya gesek', 'gaya magnet', 'gaya listrik', 'gaya gravitasi'],
        answer: 0
      },
      {
        q: 'Tempat hidup makhluk hidup disebut ...',
        options: ['habitat', 'komunitas', 'populasi', 'ekosistem'],
        answer: 0
      },
      {
        q: 'Hewan pemakan tumbuhan disebut ...',
        options: ['karnivora', 'herbivora', 'omnivora', 'insektivora'],
        answer: 1
      },
      {
        q: 'Hewan pemakan daging disebut ...',
        options: ['herbivora', 'karnivora', 'omnivora', 'detritivora'],
        answer: 1
      },
      {
        q: 'Benda yang dapat ditarik magnet biasanya terbuat dari ...',
        options: ['plastik', 'kayu', 'besi', 'kaca'],
        answer: 2
      },
      {
        q: 'Kumpulan beberapa ekosistem membentuk ...',
        options: ['bioma', 'habitat', 'populasi', 'komunitas'],
        answer: 0
      },
      {
        q: 'Contoh energi terbarukan adalah ...',
        options: ['minyak bumi', 'batu bara', 'energi matahari', 'gas alam'],
        answer: 2
      }
    ],
    sulit: [
      {
        q: 'Fotosintesis menghasilkan ...',
        options: ['oksigen dan glukosa', 'karbon dioksida dan air', 'nitrogen dan air', 'oksigen dan nitrogen'],
        answer: 0
      },
      {
        q: 'Fotosintesis dilakukan oleh tumbuhan menggunakan bantuan ...',
        options: ['bulan', 'cahaya matahari', 'angin', 'tanah'],
        answer: 1
      },
      {
        q: 'Zat hijau daun yang berperan dalam fotosintesis disebut ...',
        options: ['klorofil', 'stomata', 'xilem', 'floem'],
        answer: 0
      },
      {
        q: 'Urutan sistem pencernaan manusia yang benar adalah ...',
        options: [
          'mulut - kerongkongan - lambung - usus halus - usus besar',
          'mulut - lambung - kerongkongan - usus besar - usus halus',
          'mulut - usus halus - lambung - kerongkongan - usus besar',
          'mulut - kerongkongan - usus besar - lambung - usus halus'
        ],
        answer: 0
      },
      {
        q: 'Organ tempat penyerapan sari makanan utama adalah ...',
        options: ['lambung', 'usus halus', 'usus besar', 'kerongkongan'],
        answer: 1
      },
      {
        q: 'Planet terdekat dengan matahari adalah ...',
        options: ['Venus', 'Bumi', 'Merkurius', 'Mars'],
        answer: 2
      },
      {
        q: 'Planet yang dijuluki "Planet Merah" adalah ...',
        options: ['Jupiter', 'Mars', 'Saturnus', 'Venus'],
        answer: 1
      },
      {
        q: 'Urutan planet dari yang terdekat ke matahari adalah ...',
        options: [
          'Merkurius, Venus, Bumi, Mars',
          'Venus, Merkurius, Bumi, Mars',
          'Bumi, Venus, Merkurius, Mars',
          'Merkurius, Bumi, Venus, Mars'
        ],
        answer: 0
      },
      {
        q: 'Planet terbesar di tata surya adalah ...',
        options: ['Saturnus', 'Bumi', 'Jupiter', 'Neptunus'],
        answer: 2
      },
      {
        q: 'Gas yang dikeluarkan manusia saat bernapas adalah ...',
        options: ['oksigen', 'karbon dioksida', 'nitrogen', 'hidrogen'],
        answer: 1
      },
      {
        q: 'Organ tubuh yang berfungsi memompa darah adalah ...',
        options: ['paru-paru', 'jantung', 'ginjal', 'hati'],
        answer: 1
      },
      {
        q: 'Bahan baku yang dibutuhkan tumbuhan untuk fotosintesis adalah ...',
        options: [
          'oksigen dan glukosa',
          'karbon dioksida dan air',
          'nitrogen dan oksigen',
          'air dan oksigen'
        ],
        answer: 1
      }
    ]
  }
};

// Sanity helper so smoke tests / future features can assert consistency.
export function countQuestions() {
  let total = 0;
  for (const c of categories) {
    for (const l of levels) {
      total += questions[c][l].length;
    }
  }
  return total;
}
