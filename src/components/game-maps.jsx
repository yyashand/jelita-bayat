import { useState, useEffect } from 'react'
import { POS } from '../data/posData'
import { useCharacterMovement } from '../hooks/useCharacterMovement'

import bgImage from '../assets/maps/maps-bg.png'
import pos1Btn from '../assets/maps/maps-pos-1.png'
import pos2Btn from '../assets/maps/maps-pos-2.png'
import pos3Btn from '../assets/maps/maps-pos-3.png'
import pos4Btn from '../assets/maps/maps-pos-4.png'
import charIdle from '../assets/maps/character-idle.png'
import charWalk1 from '../assets/maps/character-walk-1.png'
import charWalk2 from '../assets/maps/character-walk-2.png'

const POS_BUTTONS = [
  pos4Btn, // Batik
  pos1Btn, // Gerabah
  pos2Btn, // Bukit
  pos3Btn, // Rowo
]
const NEAR_DISTANCE = 12 // seberapa dekat (dalam %) baru dianggap "sampai"

function GameMap({ scores, passedPos, onEnterPos }) {
  const { pos, facing, isMoving, pressKey, releaseKey } = useCharacterMovement()
  const [walkFrame, setWalkFrame] = useState(0)

  // animasi gerak kaki: gonta-ganti frame tiap 150ms selama jalan
  useEffect(() => {
    if (!isMoving) return
    const interval = setInterval(() => {
      setWalkFrame((f) => (f === 0 ? 1 : 0))
    }, 150)
    return () => clearInterval(interval)
  }, [isMoving])

  const characterImage = !isMoving
    ? charIdle
    : walkFrame === 0 ? charWalk1 : charWalk2

  const isUnlocked = (index) =>
    index === 0 || passedPos[index - 1] === true

  const distanceTo = (p) =>
    Math.hypot(pos.x - p.x, pos.y - p.y)

  return (
    <div className="relative w-full h-screen">
      <img src={bgImage} className="absolute inset-0 w-full h-full object-cover" />

        {/* Tombol pos */}
        {POS.map((p, i) => {
          const unlocked = isUnlocked(i)
          const near = unlocked && distanceTo(p) < NEAR_DISTANCE
          const done = passedPos[i] === true

          return (
            <button
              key={p.id}
              disabled={!near}
              onClick={() => onEnterPos(i)}
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 w-[18%] transition
                ${unlocked ? '' : 'grayscale opacity-50'}
                ${near ? 'scale-110 drop-shadow-[0_0_10px_gold]' : ''}
              `}
            >
              <img src={POS_BUTTONS[i]} alt={p.name} className="w-full pointer-events-none" />
              {done && (
                <span className="absolute -top-2 -right-2 bg-green-600 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">
                  ✓
                </span>
              )}
            </button>
          )
        })}

        {/* Karakter */}
        <img
          src={characterImage}
          alt="Karakter"
          style={{
            left: `${pos.x}%`,
            top: `${pos.y}%`,
            transform: `translate(-50%, -50%) scaleX(${facing})`,
          }}
          className="absolute w-[clamp(32px,5vw,64px)] z-10"
        />

        {/* D-pad untuk mobile */}
        <div className="absolute bottom-4 left-4 grid grid-cols-3 gap-1 w-32 md:hidden">
          <div />
          <DPadButton dir="ArrowUp" label="↑" pressKey={pressKey} releaseKey={releaseKey} />
          <div />
          <DPadButton dir="ArrowLeft" label="←" pressKey={pressKey} releaseKey={releaseKey} />
          <div />
          <DPadButton dir="ArrowRight" label="→" pressKey={pressKey} releaseKey={releaseKey} />
          <div />
          <DPadButton dir="ArrowDown" label="↓" pressKey={pressKey} releaseKey={releaseKey} />
          <div />
        </div>
      </div>
  )
}

function DPadButton({ dir, label, pressKey, releaseKey }) {
  return (
    <button
      onTouchStart={() => pressKey(dir)}
      onTouchEnd={() => releaseKey(dir)}
      onMouseDown={() => pressKey(dir)}
      onMouseUp={() => releaseKey(dir)}
      className="bg-white/70 rounded-full aspect-square flex items-center justify-center text-lg font-bold active:bg-white"
    >
      {label}
    </button>
  )
}

export default GameMap