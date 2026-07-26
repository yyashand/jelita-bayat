import soal1A from '../assets/pos4/soal1-a.png'
import soal1B from '../assets/pos4/soal1-b.png'
import soal2A from '../assets/pos4/soal2-a.png'
import soal2B from '../assets/pos4/soal2-b.png'
import soal3A from '../assets/pos4/soal3-a.png'
import soal3B from '../assets/pos4/soal3-b.png'
import soal4A from '../assets/pos4/soal4-a.png'
import soal4B from '../assets/pos4/soal4-b.png'
import soal5A from '../assets/pos4/soal5-a.png'
import soal5B from '../assets/pos4/soal5-b.png'

const IMAGE_MAP = {
  1: { a: soal1A, b: soal1B },
  2: { a: soal2A, b: soal2B },
  3: { a: soal3A, b: soal3B },
  4: { a: soal4A, b: soal4B },
  5: { a: soal5A, b: soal5B },
}

function PatternQuizCard({ question, onAnswer }) {
  const images = IMAGE_MAP[question.id]

  const handleClick = (index) => {
    onAnswer(index === question.correctIndex)
  }

  return (
    <div className="bg-[#faf3dd] border-4 border-green-700 rounded-3xl p-6 md:p-8 max-w-2xl w-full mx-auto">
      <p className="text-center text-xl md:text-2xl font-bold text-gray-800 mb-6">
        {question.story}
      </p>

      {/* Rangkaian pola */}
      <div className="flex justify-center items-center gap-3 mb-3">
        {question.sequence.map((key, i) => (
          <img key={i} src={images[key]} alt="" className="w-14 h-14 md:w-16 md:h-16" />
        ))}
        <div className="w-14 h-14 md:w-16 md:h-16 border-2 border-dashed border-green-600 rounded-xl flex items-center justify-center text-2xl text-green-700">
          ?
        </div>
      </div>

      {/* Pilihan gambar */}
      <div className="grid grid-cols-2 gap-4 mt-6">
        {question.options.map((key, i) => (
          <button
            key={i}
            onClick={() => handleClick(i)}
            className="bg-white border-4 border-amber-400 rounded-2xl p-4 flex items-center justify-center hover:bg-amber-50 hover:scale-105 transition"
          >
            <img src={images[key]} alt="" className="w-16 h-16" />
          </button>
        ))}
      </div>
    </div>
  )
}

export default PatternQuizCard