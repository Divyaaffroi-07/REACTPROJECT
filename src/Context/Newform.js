import React, { useInput } from 'react';
import Useinput from './Useinput';

const Newform = () => {
  const user = Useinput("");
  const pass = Useinput("");
  const handleSubmit = () => {
    alert(`Registered Successfully`);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>Username: </label>
        <input
          type="text"
          placeholder="Enter your Name"
          value={user.data}
          onChange={user.handleChange}/>

        <br /><br />

        <label>Password: </label>
        <input
          type="password"
          placeholder="Enter the Password"
          value={pass.data}
          onChange={pass.handleChange}/>
        

        <br /><br />

        <button type="submit">Submit</button>
      </form>
      <button type="button" onClick={()=>{user.Reset();pass.Reset()}}>Reset</button>
    </div>
  )
}

export default Newform

