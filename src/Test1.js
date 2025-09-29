// Theme Management for timer

import React,{useContext, useRef, useState} from 'react';
const Test1 = () => {

    const [sec,setSec]= useState(0);
    const InputRef=useRef(null);
    const handleStart=()=>{
      InputRef.current=setInterval(()=>{
        setSec((current)=>(
          current+1
        ));
      },1000);
    }
    const handleStop=()=>{
      clearInterval(InputRef.current);
      InputRef.current=null;
    }
    const handleReset=()=>{
      handleStop();
      setSec(0);
    }
  return (

    <div style={{
        backgroundColor: sec==0 ? "red" :'green'}}>
      {/* <h1>{state?"Dark":"Light"}</h1>
      <button onClick={setState}>Change</button> */}
      <h1>{sec}</h1>
      <button onClick={handleStart}>Start</button>
      <button onClick={handleStop}>Stop</button>
      <button onClick={handleReset}>Reset</button>

    </div>

  )
}

export default Test1;




