import { useState } from 'react'

const PASS_PERCENTAGE = 0.6

function Quiz({ questions, quizTitle, QuestionComponent, bgImage, onFinish }) {
  const [index, setIndex] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [feedback, setFeedback] = useState(null)

  const passThreshold = Math.ceil(questions.length * PASS_PERCENTAGE)
  
  const handleAnswer = (isCorrect) => {
    setFeedback(isCorrect ? 'correct' : 'wrong')
    setTimeout(() => {
      const newCorrectCount = isCorrect ? correctCount + 1 : correctCount
      setCorrectCount(newCorrectCount)
      setFeedback(null)

      if (index + 1 >= questions.length) {
        onFinish(newCorrectCount, newCorrectCount >= passThreshold, questions.length)
      } else {
        setIndex(index + 1)
      }
    }, 700)
  }

  return (
    <div className="relative w-full h-screen flex items-center justify-center bg-black">
      <img src={bgImage} alt="" className="absolute inset-0 w-full h-full object-cover" />

      <div className="relative z-10 w-full max-w-2xl px-4">
        <div className="flex justify-between items-center mb-4 text-white">
          <span className="font-semibold">{quizTitle}</span>
          <span>Soal {index + 1} dari {questions.length}</span>
        </div>

        <QuestionComponent key={index} question={questions[index]} onAnswer={handleAnswer} />

        {feedback && (
          <p className={`text-center mt-4 text-xl font-bold ${
            feedback === 'correct' ? 'text-green-400' : 'text-red-400'
          }`}>
            {feedback === 'correct' ? 'Benar!' : 'Belum tepat'}
          </p>
        )}
      </div>
    </div>
  )
}

export default Quiz