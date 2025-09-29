import React,{useState} from 'react'
// import LifecycleofReact from './LifecycleofReact';
import UseeffectCounter from './UseeffectCounter';

const Toggle = () => {
    const[toggle,setToggle]=useState(false);
  return (
    <div>
      <h1>{toggle}</h1>
      <button onClick={()=>setToggle(!toggle)}>
      {toggle ? "ON":"OFF"}
      {toggle && <UseeffectCounter/>}
      </button>
    </div>
  )
}

export default Toggle
