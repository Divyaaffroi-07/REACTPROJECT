//Set Interval

import React, {useState,useRef} from 'react'

const Lifecycle = () => {
    const [hour,setHour]=useState(0);
    const [minutes,setMinutes]=useState(0);
    const[second,setSecond]=useState(0);
    const Input1Ref=useRef(null);
    const Input2Ref=useRef(null);
    const Input3Ref=useRef(null);
    const Start=()=>{
    Input1Ref.current=setInterval(() => {
       setSecond((current)=>  current+1) ;  
     }, 1000);
     

     Input2Ref.current=setInterval(() => {
       setMinutes((current)=>  current+1) ;  
     }, 60000);
     Input3Ref.current=setInterval(() => {
       setHour((current)=>  current+1) ;  
     }, 3600000);
    }

    const Stop=()=>{
        clearInterval(Input1Ref.current);
        clearInterval(Input2Ref.current);
        clearInterval(Input3Ref.current);
        
    }

    const Reset=()=>{
         setHour(0);
         setMinutes(0);
        setSecond(0);
        
        
    }
  return (
    <div><h1>{hour} : {minutes} : {second}</h1>
      <button onClick={Start}>Start</button>
      <button onClick={Stop}>Stop </button>
      <button onClick={Reset}>Reset</button>
    </div>
  )
}

export default Lifecycle
