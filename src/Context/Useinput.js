import React,{useState} from 'react'

const Useinput = (name="") => {
    const[data,setData]=useState("");
    const handleChange=(e)=>{
        setData(e.target.value);
    }
    const Reset=()=>{
        setData("");
    }
  return {
    data,
    handleChange,
    Reset
  }
  
}

export default Useinput
