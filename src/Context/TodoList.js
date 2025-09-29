import React,{useState} from 'react'

const ToList = () => {
    const[input,setInput]=useState("");
    const[update,setUpdate]=useState([]);
    const [edit,setEdit]=useState(null);

    const handleSubmit=(e)=>{
        e.preventDefault();

    //   if(input!==""){
    //     setUpdate([...update,input])// ...to copy the already existing data and update(arrayname):to store the input in the update using setUpdate 
    //     setInput("") ; // to empty the set so that it can copy the existing element.
    //   }
      
    if(edit!==null){
           setUpdate(update.map((item)=>(item===edit ? input : item )));
            setEdit(null);
    }else{
        setUpdate([...update,input])

    }
       setInput("") ;
       }
    const Remove =(value)=>{
        setUpdate(update.filter((item)=>item!==value))
    } 
    const Update =(value)=>{
         setInput(value);
         setEdit(value);
    }
    
  return (
    <>
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="enter the value" value={input} onChange={(e)=>setInput(e.target.value)}/>
        <button type="submit">Add</button>
        
      </form>
    </div>
    <div>
        <ol>
            {
            update.map((value,index)=>(
                <li key={index}>{value}
                <button  onClick={()=>Remove(value)}>Remove</button>
                <button onClick={()=>Update(value)}>Update</button>
                </li>
                
            ))
            }
        </ol>
        
    </div>
    </>
  )
}

export default ToList












// import React,{useState} from 'react'

// const ToList = () => {
//     const[input,setInput]=useState("");
//     const[update,setUpdate]=useState([]);
//     const handleSubmit=(e)=>{
//         e.preventDefault();

//       if(input!==""){
//         setUpdate([...update,input])// ...to copy the already existing data and update(arrayname):to store the input in the update using setUpdate 
//         setInput("") ; // to empty the set so that it can copy the existing element.
//       }
//        }
//     const Remove =(value)=>{
//         setUpdate(update.filter((item)=>item!==value))
//     } 
    
//   return (
//     <>
//     <div>
//       <form onSubmit={handleSubmit}>
//         <input type="text" placeholder="enter the value" value={input} onChange={(e)=>setInput(e.target.value)}/>
//         <button type="submit">Add</button>
        
//       </form>
//     </div>
//     <div>
//         <ol>
//             {
//             update.map((value,index)=>(
//                 <li key={index}>{value}
//                 <button  onClick={()=>Remove(valuew)}>Remove</button>
//                 </li>
                
//             ))
//             }
//         </ol>
        
//     </div>
//     </>
//   )
// }

// export default ToList