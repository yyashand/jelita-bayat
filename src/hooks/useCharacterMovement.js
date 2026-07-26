import { useState, useEffect, useRef } from 'react'

const STEP = 0.6 // kecepatan gerak per frame (%)

export function useCharacterMovement(initial = { x: 10, y: 50 }) {
  const [pos, setPos] = useState(initial)
  const [facing, setFacing] = useState(1) // 1 = kanan, -1 = kiri
  const [isMoving, setIsMoving] = useState(false)
  const keysPressed = useRef(new Set())

  useEffect(() => {
    const handleKeyDown = (e) => keysPressed.current.add(e.key)
    const handleKeyUp = (e) => keysPressed.current.delete(e.key)
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)

    let frameId
    const loop = () => {
      const keys = keysPressed.current
      let dx = 0, dy = 0
      if (keys.has('ArrowLeft') || keys.has('a')) dx -= STEP
      if (keys.has('ArrowRight') || keys.has('d')) dx += STEP
      if (keys.has('ArrowUp') || keys.has('w')) dy -= STEP
      if (keys.has('ArrowDown') || keys.has('s')) dy += STEP

      if (dx !== 0 || dy !== 0) {
        setPos((prev) => ({
          x: Math.min(96, Math.max(2, prev.x + dx)),
          y: Math.min(94, Math.max(4, prev.y + dy)),
        }))
        if (dx !== 0) setFacing(dx > 0 ? 1 : -1)
        setIsMoving(true)
      } else {
        setIsMoving(false)
      }
      frameId = requestAnimationFrame(loop)
    }
    frameId = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
      cancelAnimationFrame(frameId)
    }
  }, [])

  // untuk tombol d-pad di layar (mobile)
  const pressKey = (key) => keysPressed.current.add(key)
  const releaseKey = (key) => keysPressed.current.delete(key)

  return { pos, facing, isMoving, pressKey, releaseKey }
}