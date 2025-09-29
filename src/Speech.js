import React from 'react'

const Speech = () => {
    const text="Ethu Nagarjuna vaaa ";
    const Speak=()=>{
        const voice=new SpeechSynthesisUtterance(text);
        speechSynthesis.speak(voice);
    }
  return (
    <div>
      <button onCLick={Speak}>Speak</button>
    </div>
  )
}

export default Speech
