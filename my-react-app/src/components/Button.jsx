import React from 'react'

const Button = ({text = "Button", bgColor = "#00ff00", color = "#fff", onClick=()=>{}}) => {
  return (
    <div>
      <button style={{background: bgColor, color, fontSize: "20px", onClick:{onClick}}}>{text}</button>
    </div>
  )
}

export default Button