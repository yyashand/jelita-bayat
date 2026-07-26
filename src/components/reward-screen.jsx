import { useState, useEffect, useRef } from 'react'
import { POS } from '../data/posData'
import StarRating from './star-rating'
import { SHEET_API_URL } from '../config'
import bgImage from '../assets/intro/intro-bg.png'

function fmtTime(sec) {
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`
}

function RewardScreen({ player, scores, pointsEarned, attempts, elapsedSeconds, onRestart }) {
  const [saveStatus, setSaveStatus] = useState('saving')
  const hasSaved = useRef(false)
  const totalPoints = pointsEarned.reduce((a, b) => a + b, 0)
  const averagePercentage = Math.round(totalPoints / pointsEarned.length)

  useEffect(() => {
    if (hasSaved.current) return 
    hasSaved.current = true

    const saveToSheet = async () => {
      try {
        await fetch(SHEET_API_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain' },
          body: JSON.stringify({
            name: player.name,
            school: player.school,
            pointsEarned,
            totalPoints,
            timeSec: elapsedSeconds,
          }),
        })
        setSaveStatus('saved')
      } catch (err) {
        console.error('Gagal simpan ke Sheet:', err)
        setSaveStatus('error')
      }
    }
    saveToSheet()
  }, [])

  return (
    <div className="relative w-full h-screen flex items-center justify-center bg-black">
      <img src={bgImage} alt="" className="absolute inset-0 w-full h-full object-cover" />

      <div className="relative z-10 w-full max-w-2xl bg-[#faf3dd] border-4 border-green-700 rounded-3xl p-6 md:p-8 mx-4">
        <div className="text-center mb-6">
          <p className="text-3xl mb-1">🏆</p>
          <h2 className="text-2xl font-bold text-gray-800">Selamat, {player.name}!</h2>
          <p className="text-gray-600">{player.school}</p>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          {POS.map((p, i) => (
            <div key={p.id} className="bg-white/70 rounded-xl p-3">
              <p className="text-xs text-gray-500 mb-1">Pos {i + 1}. {p.name}</p>
              <p className="text-sm font-semibold text-gray-700 mb-1">
                {scores[i]}/5 benar {attempts[i] > 0 ? `(percobaan ke-${attempts[i] + 1})` : ''}
              </p>
              <StarRating percentage={pointsEarned[i]} />
            </div>
          ))}
        </div>

        <div className="flex justify-around items-center bg-white/70 rounded-xl p-4 mb-4">
          <div className="text-center">
            <p className="text-xs text-gray-500">Skor Total</p>
            <p className="text-2xl font-bold text-gray-800">{totalPoints}/400</p>
            <StarRating percentage={averagePercentage} size="lg" />
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-500">Waktu Bermain</p>
            <p className="text-2xl font-bold text-gray-800">{fmtTime(elapsedSeconds)}</p>
          </div>
        </div>

        <p className="text-center text-xs text-gray-500 mb-4">
          {saveStatus === 'saving' && 'Menyimpan hasil...'}
          {saveStatus === 'saved' && '✓ Hasil tersimpan'}
          {saveStatus === 'error' && 'Gagal menyimpan hasil, tapi kamu tetap bisa lihat skor di atas'}
        </p>

        <button
          onClick={onRestart}
          className="w-full bg-amber-400 hover:bg-amber-500 text-white font-bold py-3 rounded-full"
        >
          Main Lagi
        </button>
      </div>
    </div>
  )
}

export default RewardScreen