import React, { useState } from 'react'
const ToDo2 = () => {
    const[data,setData]=useState("") 
    const[amount,setAmount]=useState(0) 
    const[update,setUpdate]=useState([])
    const[edit,setEdit]=useState(null); 
    const handleSubmit=(e)=>{
        e.preventDefault();
   
    if(edit!=null){
         setUpdate(update.map((item)=>(item===edit?{name:data,amount:amount}:item)));
         setEdit(null);
         
    }else{
         setUpdate([...update,{name:data,amount:amount}]);
         
    }
    setData(""); 
    setAmount("");
    }
    const Remove=(value)=>{
      setUpdate(update.filter((item)=>item!==value))
    }
    const Update=(value)=>{
        setData(value.name);   
        setAmount(value.amount);
        setEdit(value);    
    }

  return (
    <>
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Enter the value" value={data}
        onChange={(e)=>setData(e.target.value)}></input>

        <input type="number" placecholder="Enter the amount" value={amount}
        onChange={(e)=>setAmount(e.target.value)}></input>
        
        <button type="submit">Add</button>
        

      </form>
     
      
    </div>
    <div>
         <ol>
            {
                update.map((value,index)=>(
                  <li key={index}>
                    {value.name} -₹{value.amount}
                  <button onClick={()=>Remove(value)}>Remove</button>
                  <button onClick={()=>Update(value)}>Update</button>
                  </li>
                ))
            }
        </ol>
    </div>
    </>
   
   
  )
}

export default ToDo2