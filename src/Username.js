import React,{useState} from 'react'

const Username = () => {
    const [user,setUser]=useState("");
    const [pwd,setPwd]=useState("");
    const handleSubmit=()=>{
    alert(`Name:${user}
    Password:${pwd}`);
    }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="username">Username: </label>
        <input type="text" name="username" placeholder='Enter Username'
        value={user} onChange={(e)=>setUser(e.target.value)}></input><br></br>
        <label htmlFor="Password">Passowrd: </label>
        <input type="Password" name="Password" placeholder ="Enter Password"
        value={pwd} onChange={(e)=>setPwd(e.target.value)}></input><br></br>
        <button type="submit" >Submit</button>
      </form>
    </div>
  )
}

export default Username
