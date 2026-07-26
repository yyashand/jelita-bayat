function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function generateOptions(answer) {
  const opts = new Set([answer])
  while (opts.size < 4) {
    const delta = randInt(-3, 3)
    if (delta === 0) continue
    const v = answer + delta
    if (v >= 0) opts.add(v)
  }
  return shuffle([...opts])
}

export function generatePos1Questions(count = 5) {
  const questions = []
  for (let i = 0; i < count; i++) {
    const operator = i % 2 === 0 ? '+' : '-'
    let a, b
    if (operator === '+') {
      a = randInt(1, 9)
      b = randInt(1, 9)
    } else {
      a = randInt(2, 9)
      b = randInt(1, a-1)
    }
    const answer = operator === '+' ? a + b : a - b
    const options = generateOptions(answer)
    questions.push({
      a,
      b,
      operator,
      options,
      correctIndex: options.indexOf(answer),
    })
  }
  return questions
}

const HEIGHT_LEVELS = { 1: 56, 2: 80, 3: 104, 4: 128 } // px, dipakai buat scaling visual

export function generatePos2Questions(count = 5) {
  const questions = []
  for (let i = 0; i < count; i++) {
    const type = i % 2 === 0 ? 'tree' : 'mountain'
    const sizes = shuffle([1, 2, 3, 4]).slice(0, 3)
    const direction = Math.random() < 0.5 ? 'asc' : 'desc' // acak arah urutan

    const sortedAsc = [...sizes].sort((a, b) => a - b)
    const correctOrder = direction === 'asc' ? sortedAsc : [...sortedAsc].reverse()

    questions.push({
      type,
      items: sizes,
      direction,
      correctOrder,
    })
  }
  return questions
}

const POS3_QUESTIONS_RAW = [
  {
    story: 'Saat berwisata ke Rowo Jombor, Dika melihat 12 kapal yang sedang berlayar di danau. Angka 2 pada bilangan 12 bernilai…',
    type: 'placevalue',
    options: ['Satuan', 'Puluhan'],
    answer: 'Satuan',
  },
  {
    story: 'Di dermaga Rowo Jombor ada 3 perahu merah dan 4 perahu berwarna biru. Berapakah jumlah perahu di dermaga?',
    type: 'addition',
    answer: 7,
  },
  {
    story: 'Di Rowo Jombor terdapat 19 bunga teratai. Tuliskan nilai tempat angka 1 pada bilangan 19!',
    type: 'placevalue',
    options: ['Satuan', 'Puluhan'],
    answer: 'Puluhan',
  },
  {
    story: 'Seorang nelayan menangkap 8 ikan nila dan 4 bawal di Rowo Jombor. Berapakah jumlah ikan yang ditangkap nelayan?',
    type: 'addition',
    answer: 12,
  },
  {
    story: 'Di dermaga Rowo Jombor terdapat 17 perahu yang sedang bersandar. Angka 7 pada bilangan 17 bernilai…',
    type: 'placevalue',
    options: ['Satuan', 'Puluhan'],
    answer: 'Satuan',
  },
]

export function generatePos3Questions() {
  return POS3_QUESTIONS_RAW.map((q) => {
    if (q.type === 'placevalue') {
      const options = shuffle(q.options)
      return {
        type: 'placevalue',
        story: q.story,
        options,
        correctIndex: options.indexOf(q.answer),
      }
    } else {
      // soal penjumlahan cerita: bikin 4 pilihan (1 benar + 3 pengecoh)
      const options = generateOptions(q.answer)
      return {
        type: 'addition',
        story: q.story,
        options,
        correctIndex: options.indexOf(q.answer),
      }
    }
  })
}

const POS4_QUESTIONS_RAW = [
  {
    id: 1,
    type: 'image-sequence',
    story: 'Gambar apa yang harus Ibu buat selanjutnya?',
    sequence: ['a', 'b', 'a', 'b', 'a', 'b'],
    answer: 'a',
    labels: { a: 'Daun singkong', b: 'Bunga' },
  },
  {
    id: 2,
    type: 'image-sequence',
    story: 'Gambar apa yang harus Ibu buat selanjutnya?',
    sequence: ['a', 'b', 'a', 'b', 'a' ],
    answer: 'b',
    labels: { a: 'Segitiga besar', b: 'Segitiga kecil' },
  },
  {
    id: 3,
    type: 'image-sequence',
    story: 'Bentuk apa yang muncul selanjutnya?',
    sequence: ['a', 'b', 'a', 'b', 'a', 'b'],
    answer: 'a',
    labels: { a: 'Lingkaran', b: 'Segitiga' },
  },
  {
    id: 4,
    type: 'image-sequence',
    story: 'Gambar apa yang harus dibuat selanjutnya?',
    sequence: ['a', 'b', 'a', 'b', 'a'],
    answer: 'b',
    labels: { a: 'Garis lurus', b: 'Garis lengkung' },
  },
  {
    id: 5,
    type: 'image-sequence',
    story: 'Bangun datar apa selanjutnya?',
    sequence: ['a', 'b', 'a', 'b', 'a', 'b'],
    answer: 'a',
    labels: { a: 'Persegi', b: 'Persegi panjang' },
  },
]

export function generatePos4Questions() {
  return POS4_QUESTIONS_RAW.map((q) => {
    const options = shuffle(['a', 'b'])
    return {
      id: q.id,
      type: 'image-sequence',
      story: q.story,
      sequence: q.sequence,
      labels: q.labels,
      options,
      correctIndex: options.indexOf(q.answer),
    }
  })
}

export { HEIGHT_LEVELS }