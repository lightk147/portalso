import React from 'react'
import Button from './Button'

const Card = () => {
  return (
    <div style={{fontSize:"80px", }}>
        <div style={{border:"5px solid #000", borderRadius:"10px", borderColor:"black", width:"300px", height:"150px", alignItems:"center",display:"flex", flexDirection:"column", fontSize:"30px"}}>
            <p style={{fontSize:"30px" }}><strong>Card Component</strong></p>
            <Button text={"ADD"} bgColor={"green"} />
            </div>
    </div>
  )
}

export default Card
