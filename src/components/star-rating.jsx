function StarRating({ percentage, size = 'md' }) {
  const totalStars = 5
  const filledStars = Math.round((percentage / 100) * totalStars)
  const sizeClass = size === 'lg' ? 'text-3xl' : 'text-xl'

  return (
    <div className={`flex gap-1 ${sizeClass}`}>
      {Array.from({ length: totalStars }).map((_, i) => (
        <span key={i} className={i < filledStars ? 'text-yellow-400' : 'text-gray-300'}>
          ★
        </span>
      ))}
    </div>
  )
}

export default StarRating