
import React,{useState} from 'react'
import '../src/External.css'; //externall css

const Login = () => {
    const [email,setEmail]=useState("");
        const [pass,setPass]=useState("");
        const [message,setMessage]=useState("");
        const handleSubmit=(e)=>{
            e.preventDefault();
            setMessage("Loading.....");
            if(email==="Divya@gmail.com" && pass==="123456"){
                setTimeout(() =>{
                    setMessage("Login Sucessfull");
                },3000);
            }
            else{
                setTimeout(()=>{
                    setMessage("Login Failed");
                },3000);            }
        }
      return (
        //external css--
        <div id="container"> 
        
            <form onSubmit={handleSubmit}>
                <h1>Register form</h1>
                
                <label for="gmail">Gmail: </label>
                
                <input type="text" placeholder="Email" 
                value={email} onChange={(e)=>setEmail(e.target.value)}></input><br></br>
                <label for="pass">Password: </label>
                <input type="password" placeholder="password"
                value={pass} onChange={(e)=>setPass(e.target.value)}/><br></br>
                <button type="submit">SUBMIT</button>
                {message && <p style={{color:"red"}}>{message}</p>}
                
            </form>  
        </div>
      )
    }

export default Login
