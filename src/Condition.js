import React from 'react'

const Condition = () => {
    const age=23;
  return (
    <div>
      <h1>{age>=18 ?"Eligible":"Not Eligible"}</h1>
    </div>
  )
}

export default Condition
