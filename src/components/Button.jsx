import React from 'react'

function Button({text, bgColor = "bg-green-600",onClick,disabled}) {
  return (
     <button
      onClick={onClick}
      disabled={disabled}
      className={`${bgColor} text-white text-[10px] px-4 py-1 rounded ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      }`}
    >
     {text}   
    </button>
  )
}

export default Button