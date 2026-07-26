function StoryQuizCard({ question, onAnswer }) {
  const { story, options, correctIndex, type } = question

  const handleClick = (index) => {
    onAnswer(index === correctIndex)
  }

  const gridCols = type === 'placevalue' ? 'grid-cols-2' : 'grid-cols-4'

  return (
    <div className="bg-[#faf3dd] border-4 border-green-700 rounded-3xl p-6 md:p-8 max-w-2xl w-full mx-auto">
      <p className="text-center text-xl md:text-2xl font-bold text-gray-800 mb-6">
        {story}
      </p>

      <div className={`grid ${gridCols} gap-3`}>
        {options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleClick(i)}
            className={`bg-white border-4 border-amber-400 rounded-2xl font-bold text-gray-800 hover:bg-amber-50 hover:scale-105 transition
              ${type === 'placevalue' ? 'py-6 text-lg md:text-xl' : 'aspect-square text-2xl md:text-3xl'}
            `}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  )
}

export default StoryQuizCard