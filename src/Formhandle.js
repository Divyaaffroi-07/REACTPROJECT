import React,{useState} from 'react'

const Formhandle = () => {
    const [input1,setInput1]=useState("");
    const handleSubmit=(e)=>{
         
        alert(`Name: ${input1}`);  
    }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="username">Username: </label>
        <input type="text" name="username" placeholder='Enter Username'
        value={input1} onChange={(e)=>setInput1(e.target.value)}></input><br></br>

        <label htmlFor="password">Password: </label>
        <input type="password" name="Password" placeholder ='Enter Password'
        ></input><br></br>

        <button type="submit">Submit</button>
        </form>
    </div>
  )
}

export default Formhandle
