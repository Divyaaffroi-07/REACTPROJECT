import React ,{useContext, useState}from 'react';
import Countercontext from './Countercontext';

const Theme = () => {
    const {toggle,toggleButton}=useContext(Countercontext);
      return (
        <>

          

    <div style={{
      backgroundColor: toggle?"purple":"bisque"
    }}>
      <h1>{toggle ? "Dark" : "Light"}</h1>
    <button onClick={toggleButton}>Change Color</button>  
    </div>
    </>
  )
}

export default Theme;
