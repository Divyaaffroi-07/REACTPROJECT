import React ,{useEffect, useState} from 'react'

const UseeffectCounter = () => {
    const [count,setCount]=useState(0);

useEffect(() => {
 console.log("Initialized Successfull");
}, []);


useEffect(() => {
    if(count>0){
 console.log(" Updated Sucessfully",count);
    }
}, [count])


useEffect(() => {
  
  return () => {
    console.log("Removed Successfully");
   
  }
}, [])

const handleIncre=()=>{
    setCount(count+1);
}
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={handleIncre}>Increment</button>
    </div>
  )
}

export default UseeffectCounter


