import { useState } from 'react'
import bgImage from '../assets/intro/intro-bg.png'
import iconUser from '../assets/login/login_icon-name.png'
import iconSchool from '../assets/login/login_icon-school.png'
import buttonImage from '../assets/login/login_button.png'
import buttonHoverImage from '../assets/login/login_button-hover.png'
import topIcon from '../assets/login/login_icon-top.png'

function LoginForm({ onSubmit }) {
  const [name, setName] = useState('')
  const [school, setSchool] = useState('')
  const [error, setError] = useState('')
  const [isHovered, setIsHovered] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !school.trim()) {
      setError('Isi nama dan sekolah dulu, ya.')
      return
    }
    onSubmit({ name: name.trim(), school: school.trim() })
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center">

      <img
        src={bgImage}
        alt="Latar Jelita Bayat"
        className="absolute inset-0 w-full h-full object-cover"
      />

     <form
      onSubmit={handleSubmit}
      className="
        relative
        z-10
        w-[38%]
        min-w-[420px]
        max-w-[620px]
        bg-[#faf3dd]
        border-4
        border-[#498021]
        rounded-3xl
        p-8
        pt-12
        text-center
        shadow-xl
      "
    >

        <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 bg-[#498021] rounded-full border-4 border-white shadow-lg flex items-center justify-center">
            <img src={topIcon} alt="Icon" className="w-10 h-10 object-contain"/>
        </div>

        <h2 className="text-xl font-bold text-gray-800">SELAMAT DATANG!</h2>
        <p className="text-sm text-gray-600 mb-6">
          Silahkan isi data diri untuk memulai
        </p>

          <div className="text-left mb-4">
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-1">
            <img src={iconUser} alt="" className="w-4 h-4" />
            Nama Lengkap
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Masukkan nama lengkap"
            className="w-full border-2 border-[#498021] rounded-lg px-3 py-2 outline-none focus:border-[#498021]"
          />
        </div>

        <div className="text-left mb-2">
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-1">
            <img src={iconSchool} alt="" className="w-4 h-4" />
            Sekolah Asal
          </label>
          <input
            type="text"
            value={school}
            onChange={(e) => setSchool(e.target.value)}
            placeholder="Masukkan sekolah asal"
            className="w-full border-2 border-[#498021] rounded-lg px-3 py-2 outline-none focus:border-[#498021]"
          />
        </div>

        {error && (
          <p className="text-red-600 text-sm mb-2">{error}</p>
        )}

        <button
          type="submit"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="mt-4 w-[32%] mx-auto transition-transform duration-150 hover:scale-105"
        >
          <img
            src={isHovered ? buttonHoverImage : buttonImage}
            alt="Mulai"
            className="w-full"
          />
        </button>
      </form>
    </div>
  )
}

export default LoginForm