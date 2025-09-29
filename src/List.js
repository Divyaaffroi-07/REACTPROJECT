import React from 'react'

const List = () => {
    const arr=["Apple","Banana","Orange","Dragon Fruit"];
    const key=1;
  return (
    <div>
      <ol>
        {
        arr.map((value,index)=>(
            <li key={index}>{value}</li>
        ))
    }
      </ol>
    </div>
  )
}

export default List
