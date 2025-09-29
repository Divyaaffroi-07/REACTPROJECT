import React,{useRef} from 'react'

const Uncontrolled = () => {
    const UserRef=useRef(null);
    const PassRef=useRef(null);
    const handlesubmit=()=>{
        alert (`${UserRef.current.value} and ${PassRef.current.value}`)
    }

  return (
     <form onSubmit={handlesubmit}>
       <div>
        <label For="username">Username: </label>
        <input type="text" ref={UserRef}  placeholder='Enter Username'></input><br></br>
        <label htmlFor="Password">Passowrd: </label>
        <input type="Password" ref={PassRef}  placeholder ="Enter Password"></input><br></br>
        <button type="submit">Submit</button>
    </div>
     </form> 
  )
}

export default Uncontrolled
