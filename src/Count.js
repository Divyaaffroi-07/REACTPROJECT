import React,{useState} from 'react'

const Count = () => {
    const [name,setName]=useState('Divya');
    const [state,setState]=useState(0);
    const handleIncrement=()=>{
        setState(state+1);
    }
    const handleDecrement=()=>{
        setState(state-1);
    }
    const handleName=()=>{
        setName('Mohana Divya');
    }
  return (
    <div>
      <h1>{state}</h1>
      <h1>{name}</h1>
      <button onClick={handleIncrement}>Increment</button>
      <button onClick={handleDecrement}>Decrement</button>
      <button onClick={handleName}>Name</button>
    </div>
  )
}

export default Count
