import { useState } from 'react'
import treeIcon from '../assets/pos2/icon-tree.png'
import mountainIcon from '../assets/pos2/icon-mountain.png'
import { HEIGHT_LEVELS } from '../data/quiz-data'

const ICON = { tree: treeIcon, mountain: mountainIcon }

function OrderQuizCard({ question, onAnswer }) {
  const { type, items, correctOrder, direction } = question
  const [assign, setAssign] = useState(Array(items.length).fill(null))
  const [selectedItem, setSelectedItem] = useState(null)
  const [checked, setChecked] = useState(false)
  const [isCorrect, setIsCorrect] = useState(null)

  const icon = ICON[type]
  const label = (() => {
    if (type === 'tree') {
        return direction === 'asc' ? 'pendek ke tinggi' : 'tinggi ke pendek'
    } else {
        return direction === 'asc' ? 'kecil ke besar' : 'besar ke kecil'
    }
    })()
    
  const handleItemClick = (itemIdx) => {
    if (checked || assign.includes(itemIdx)) return
    setSelectedItem(itemIdx)
  }

  const handleSlotClick = (slotIdx) => {
    if (checked) return
    if (assign[slotIdx] !== null) {
      const newAssign = [...assign]
      newAssign[slotIdx] = null
      setAssign(newAssign)
      return
    }
    if (selectedItem === null) return
    const newAssign = [...assign]
    newAssign[slotIdx] = selectedItem
    setAssign(newAssign)
    setSelectedItem(null)
  }

  const handleCheck = () => {
    if (assign.includes(null)) return
    const placedValues = assign.map((itemIdx) => items[itemIdx])
    const correct = placedValues.every((v, i) => v === correctOrder[i])
    setIsCorrect(correct)
    setChecked(true)
    setTimeout(() => onAnswer(correct), 700)
  }

  return (
    <div className="bg-[#faf3dd] border-4 border-green-700 rounded-3xl p-6 md:p-8 max-w-2xl w-full mx-auto">
      <p className="text-center text-xl md:text-2xl font-bold text-gray-800 mb-6">
        Ketuk gambar, lalu ketuk kotak. Urutkan dari yang paling {label}.
      </p>

      {/* Slot urutan */}
      <div className="flex justify-center items-end gap-3 mb-8 h-36">
        {assign.map((itemIdx, slotIdx) => (
          <button
            key={slotIdx}
            onClick={() => handleSlotClick(slotIdx)}
            className={`w-16 h-32 border-2 border-dashed rounded-xl flex items-end justify-center bg-white/50 ${
              checked
                ? isCorrect
                  ? 'border-green-600 bg-green-100'
                  : 'border-red-500 bg-red-100'
                : 'border-green-600'
            }`}
          >
            {itemIdx !== null && (
              <img src={icon} alt="" style={{ height: `${HEIGHT_LEVELS[items[itemIdx]]}px` }} />
            )}
          </button>
        ))}
      </div>

      {/* Sumber gambar */}
      <div className="flex justify-center gap-3 mb-6 flex-wrap">
        {items.map((size, itemIdx) => {
          const placed = assign.includes(itemIdx)
          return (
            <button
              key={itemIdx}
              disabled={placed}
              onClick={() => handleItemClick(itemIdx)}
              className={`h-32 w-16 flex items-end justify-center rounded-xl border-2 transition ${
                placed
                  ? 'opacity-20 border-transparent'
                  : selectedItem === itemIdx
                  ? 'border-amber-500 bg-amber-50 scale-105'
                  : 'border-transparent'
              }`}
            >
              <img src={icon} alt="" style={{ height: `${HEIGHT_LEVELS[size]}px` }} />
            </button>
          )
        })}
      </div>

      <button
        onClick={handleCheck}
        disabled={assign.includes(null) || checked}
        className="w-full bg-amber-400 hover:bg-amber-500 disabled:opacity-40 text-white font-bold py-3 rounded-full"
      >
        Cek Jawaban
      </button>
    </div>
  )
}

export default OrderQuizCard