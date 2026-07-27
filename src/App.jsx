import { useState } from 'react'
import MainMenu from './components/main-menu'
import LoginForm from './components/login-form'
import GameMap from './components/game-maps'
import PosIntro from './components/pos-intro'
import Quiz from './components/quiz'
import RewardScreen from './components/reward-screen'
import MathQuizCard from './components/MathQuizCard'
import OrderQuizCard from './components/OrderQuizCard'
import StoryQuizCard from './components/StoryQuizCard'
import PatternQuizCard from './components/PatternQuizCard'
import { POS } from './data/posData'
import {generatePos1Questions, generatePos2Questions, generatePos3Questions, generatePos4Questions,} from './data/quiz-data'
import bgMath from './assets/intro/intro-bg.png'
import bgOrder from './assets/intro/intro-bg.png'
import bgStory from './assets/intro/intro-bg.png'
import bgPattern from './assets/intro/intro-bg.png'

function App() {
  const [screen, setScreen] = useState('menu')
  const [player, setPlayer] = useState({ name: '', school: '' })
  const [scores, setScores] = useState([null, null, null, null])
  const [passedPos, setPassedPos] = useState([false, false, false, false])
  const [attempts, setAttempts] = useState([0, 0, 0, 0])
  const [pointsEarned, setPointsEarned] = useState([0, 0, 0, 0])
  const [currentPos, setCurrentPos] = useState(0)
  const [quizQuestions, setQuizQuestions] = useState([])
  const [startTime, setStartTime] = useState(null)

  const handleLogin = (data) => {
    setPlayer(data)
    setStartTime(Date.now())
    setScreen('map')
  }

  const handleEnterPos = (index) => {
    setCurrentPos(index)
    setScreen('intro')
  }

  const handleIntroFinish = () => {
  if (currentPos === 0) setQuizQuestions(generatePos4Questions())     // Batik
  if (currentPos === 1) setQuizQuestions(generatePos1Questions(5))    // Gerabah
  if (currentPos === 2) setQuizQuestions(generatePos2Questions(5))    // Bukit
  if (currentPos === 3) setQuizQuestions(generatePos3Questions())     // Rowo

  setScreen('quiz')
}

  const handleQuizFinish = (correctCount, passed, totalQuestions) => {
    const attemptIndex = attempts[currentPos]
    const pointsPerCorrect = Math.max(20 - attemptIndex, 4)
    const earnedScore = correctCount * pointsPerCorrect
    const maxScore = totalQuestions * 20

    const newScores = [...scores]
    newScores[currentPos] = correctCount
    setScores(newScores)

    if (passed) {
      const newPassed = [...passedPos]
      newPassed[currentPos] = true
      setPassedPos(newPassed)

      const newPoints = [...pointsEarned]
      newPoints[currentPos] = Math.round((earnedScore / maxScore) * 100)
      setPointsEarned(newPoints)

      if (currentPos === 3) {
        setScreen('reward')
      } else {
        setScreen('map')
      }
    } else {
      const newAttempts = [...attempts]
      newAttempts[currentPos] += 1
      setAttempts(newAttempts)
      setScreen('intro')
    }
  }

  const handleRestart = () => {
    setScreen('menu')
    setPlayer({ name: '', school: '' })
    setScores([null, null, null, null])
    setPassedPos([false, false, false, false])
    setAttempts([0, 0, 0, 0])
    setPointsEarned([0, 0, 0, 0])
    setCurrentPos(0)
    setStartTime(null)
  }

  return (
    <div className="w-screen h-screen bg-black flex items-center justify-center overflow-hidden">
      <div
        className="
          relative
          aspect-video
          h-[min(100vh,56.25vw)]
          overflow-hidden
          bg-black
        "
      >
        {screen === 'menu' && (
          <MainMenu onStart={() => setScreen('login')} />
        )}

        {screen === 'login' && (
          <LoginForm onSubmit={handleLogin} />
        )}

        {screen === 'map' && (
          <GameMap
            scores={scores}
            passedPos={passedPos}
            onEnterPos={handleEnterPos}
          />
        )}

        {screen === 'intro' && (
          <PosIntro
            pos={POS[currentPos]}
            posNumber={currentPos + 1}
            onFinish={handleIntroFinish}
          />
        )}

        {screen === 'quiz' && currentPos === 0 && (
          <Quiz
            questions={quizQuestions}
            quizTitle={POS[0].quizTitle}
            QuestionComponent={PatternQuizCard}
            bgImage={bgPattern}
            onFinish={handleQuizFinish}
          />
        )}

        {screen === 'quiz' && currentPos === 1 && (
          <Quiz
            questions={quizQuestions}
            quizTitle={POS[1].quizTitle}
            QuestionComponent={MathQuizCard}
            bgImage={bgMath}
            onFinish={handleQuizFinish}
          />
        )}

        {screen === 'quiz' && currentPos === 2 && (
          <Quiz
            questions={quizQuestions}
            quizTitle={POS[2].quizTitle}
            QuestionComponent={OrderQuizCard}
            bgImage={bgOrder}
            onFinish={handleQuizFinish}
          />
        )}

        {screen === 'quiz' && currentPos === 3 && (
          <Quiz
            questions={quizQuestions}
            quizTitle={POS[3].quizTitle}
            QuestionComponent={StoryQuizCard}
            bgImage={bgStory}
            onFinish={handleQuizFinish}
          />
        )}

        {screen === 'reward' && (
          <RewardScreen
            player={player}
            scores={scores}
            pointsEarned={pointsEarned}
            attempts={attempts}
            elapsedSeconds={
              startTime
                ? Math.floor((Date.now() - startTime) / 1000)
                : 0
            }
            onRestart={handleRestart}
          />
        )}
      </div>
    </div>
  )
}

export default App