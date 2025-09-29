import React,{useState} from 'react'
import style from "../src/Css.module.css";
const Register = () => {
    const [email,setEmail]=useState("");
    const [pass,setPass]=useState("");
    const [eerror,setEerror]=useState("");
    const [perror,setPerror]=useState("");
    const [message,setMessage]=useState("");
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const handleSubmit=(e)=>{
        e.preventDefault();
        setMessage("");
        setEerror("");
        setPerror("");
        if(!email && !pass){
            setMessage("Form is empty");
        }
        else if(!emailRegex.test(email)){
            setEerror("Email must be valid");
        }
        else if(pass.length<=6){
            setPerror("Must be 6 character");
        }else{
            alert(`Register Successfully: ${email} and ${pass}`);
        }
    }
  return (
    <div className={style.container} ><center>
        <form onSubmit={handleSubmit}>
        
            
            <p style={{backgroundColor:'brown'}}>
            <h1><center>Login Form </center></h1>
            
            <label for="username">UserName: </label>
            {eerror &&<p style={{color:"red"}}>Invalid Email</p>}
            <input type="text" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)}></input><br></br>
            <label for="pass">Password: </label>
            {perror &&<p style={{color:"red"}}>Invalid Password</p>}
            <input type="password" placeholder="password"
            value={pass} onChange={(e)=>setPass(e.target.value)}/><br></br>
            <button type="submit">SUBMIT</button>
          
            </p>
        </form>
        </center>  
    </div>
  )
}

export default Register