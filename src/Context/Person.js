import React, { useContext } from 'react';
import Countercontext from './Countercontext';

const Person = () => {
    const {name}=useContext(Countercontext);
  return (
    <div>
      <h1>{name}</h1>
    </div>
  );
}

export default Person;
