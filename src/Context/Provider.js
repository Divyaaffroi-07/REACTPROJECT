import React,{useState} from 'react'
import Countercontext from './Countercontext';
import Display from './Display';
import Increment from './Increment';
import Person from './Person';
import Theme from './Theme';



const Provider = () => {
   const [state,setState]=useState(0);
   const [toggle,setToggle]=useState(false);
   const name="Divya";

   const handleIncrement=()=>{
    setState(state+1);
   }
   const toggleButton=()=>{
    setToggle(!toggle);
   }
  return (
    <div>
      <Countercontext.Provider value={{state,toggleButton,toggle,handleIncrement,name}}>
      <Display/>
      <Increment/>
      <Person/>
      <Theme/>
      </Countercontext.Provider>
    </div>
  )
}

export default Provider
