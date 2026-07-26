import { useState, useEffect } from 'react'
import bgImage from '../assets/intro/intro-bg.png'
import frameImage from '../assets/intro/intro-frame.png'

const AUTO_ADVANCE_SECONDS = 15

function PosIntro({ pos, posNumber, onFinish }) {
  const [visible, setVisible] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState(AUTO_ADVANCE_SECONDS)

  // trigger fade-in sesaat setelah komponen muncul
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(t)
  }, [])

  // countdown auto-advance
  useEffect(() => {
    if (secondsLeft <= 0) {
      onFinish()
      return
    }
    const t = setTimeout(() => setSecondsLeft((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [secondsLeft, onFinish])

  const progressPercent = (secondsLeft / AUTO_ADVANCE_SECONDS) * 100

  return (
    <div className="relative w-full h-screen">
      <img src={bgImage} className="absolute inset-0 w-full h-full object-cover" />

        {/* Kartu foto + frame, fade in */}
        <div
          className={`absolute inset-[6%] transition-opacity duration-700 ${
            visible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="relative w-full h-full">
            {/* Foto */}
            <img
              src={pos.foto}
              alt={pos.name}
              className="absolute inset-[3%] w-[94%] h-[94%] object-cover rounded-xl"
            />
            {/* Frame dekoratif di atasnya */}
            <img
              src={frameImage}
              alt=""
              className="absolute inset-0 w-full h-full pointer-events-none"
            />
            {/* Caption di bawah foto */}
            <div className="absolute bottom-[8%] left-[6%] right-[6%] bg-black/60 rounded-lg px-4 py-3">
              <p className="text-white text-sm md:text-base text-center leading-relaxed">
                {pos.caption}
              </p>
            </div>
          </div>
        </div>

        {/* Progress bar auto-advance */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-[60%] h-1.5 bg-white/40 rounded-full overflow-hidden">
          <div
            className="h-full bg-yellow-400 transition-all duration-1000 ease-linear"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Tombol lewati */}
        <button
          onClick={onFinish}
          className="absolute top-4 right-4 bg-white/80 hover:bg-white text-gray-800 text-sm font-semibold px-4 py-2 rounded-full"
        >
          Lewati →
        </button>
      </div>
    )
}

export default PosIntro