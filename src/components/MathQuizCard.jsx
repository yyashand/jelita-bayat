import potIcon from '../assets/pos1/pot-icon.png'
import operatorPlus from '../assets/pos1/operator-plus.png'
import operatorMinus from '../assets/pos1/operator-minus.png'

function PotBox({ count }) {
  return (
    <div
      className="
        w-122
        h-62
        bg-white
        border-4
        border-[#498021]
        rounded-2xl
        grid
        grid-cols-3
        grid-rows-3
        place-items-center
        p-4
      "
    >
      {Array.from({ length: count }).map((_, i) => (
        <img
          key={i}
          src={potIcon}
          alt=""
          className="w-30 h-30 md:w-34 md:h-34 object-contain"
        />
      ))}
    </div>
  )
}

function MathQuizCard({ question, onAnswer }) {
  const { a, b, operator, options, correctIndex } = question

  const handleClick = (index) => {
    onAnswer(index === correctIndex)
  }

  return (
    <div className="bg-[#faf3dd] border-4 border-[#498021] rounded-3xl w-full mx-auto p-8 md:p-12 ">
      {/* Teks instruksi */}
      <p className="text-center text-xl md:text-2xl font-bold text-gray-800 mb-6">
        Pilih jawaban yang paling tepat!
      </p>

      {/* Baris kotak gerabah + operator */}
      <div className="flex items-center gap-3 md:gap-6 mb-8">
        <PotBox count={a} />
        <img
          src={operator === '+' ? operatorPlus : operatorMinus}
          alt={operator}
          className="w-16 h-16 md:w-20 md:h-20 shrink-0"
        />
        <PotBox count={b} />
      </div>

      {/* Grid jawaban */}
      <div className="grid grid-cols-4 gap-3">
        {options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleClick(i)}
            className="aspect-square bg-white border-4 border-amber-400 rounded-2xl text-3xl md:text-4xl font-bold text-gray-800 hover:bg-amber-50 hover:scale-105 transition"
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  )
}

export default MathQuizCard