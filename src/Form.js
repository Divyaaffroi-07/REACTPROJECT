import React,{useState} from 'react'
//Error handling
const Form = () => {
    const [user,setUser]=useState("");
    const [error,setError]=useState("");
    const handleSubmit=(e)=>{
         e.preventDefault();
        if(!user){
            setError("UserName is required")
        }
        else{
        setError("");
        console.log(user)
        
       
        }
    }
  return (
    //Inline 
    // <div style={{backgroundColor:"red",
    // textAlign: "Center",padding:"20px",BorderRadius:"5px"}}>

    //Internal
    <>
    <style>
      {`
      #container{
      background-color:orange;
      text-align:center;
      padding:10px;
      }
      `}
    </style>

      <div className="container">
      <form onSubmit={handleSubmit}>
        <label for="username">Username: </label>
        <input type="text" name="username" placeholder='Enter Username'
        value={user} onChange={(e)=>setUser(e.target.value)}/>
        {error && <p style={{color:"red"}}>{error}</p>}
        <button type="submit">Submit</button>
        </form>
    </div>
    </>
  )
}

export default Form