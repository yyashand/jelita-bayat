import { useState } from 'react'
import bgImage from '../assets/main-menu/main-menu_bg.png'
import logoImage from '../assets/main-menu/logo.png'
import buttonImage from '../assets/main-menu/main-menu_button.png'
import buttonHoverImage from '../assets/main-menu/main-menu_button-hover.png'

function MainMenu({ onStart }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div className="w-full h-screen flex items-center justify-center bg-black">
      <div className="w-screen h-screen relative overflow-hidden">
        
        <img
          src={bgImage}
          alt="Latar Jelita Bayat"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <img
          src={logoImage}
          alt="Jelita Bayat"
          className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[45%]"
        />

        <button
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onClick={onStart}
          className="absolute bottom-[12%] left-1/2 -translate-x-1/2 w-[16%] transition-transform duration-150 hover:scale-105"
        >
          <img
            src={isHovered ? buttonHoverImage : buttonImage}
            alt="Bermain"
            className="w-full"
          />
        </button>
      </div>
    </div>
  )
}

export default MainMenu