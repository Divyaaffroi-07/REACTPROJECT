import React ,{useState}from 'react'

const Timeout = () => {
  const[data,setdata]=useState("");
    const handleotp=()=>{
        
        alert('OTP is verified');
    }
setTimeout(()=>{
  console.log("OTP is Expired")
},5000);

  return (
    <div>
      <label for="otp">OTP: </label>
      <input type="text" placeholder='Enter your OTP' 
      onBlur={()=>{console.log("This is not Focus input")}}
      onFocus={()=>{console.log("Focus the input")}}
      value={data}
      onChange={(e)=>setdata(e.target.value)}
      >
     </input>
      <button onClick={handleotp}>Click</button>
     
    </div>
  )
}

export default Timeout
