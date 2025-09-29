import React from 'react'
import {useDispatch, useSelector} from "react-redux"
import {addToCart} from './CartAction';
import { removeFromCart } from './CartAction';

const Ui = () => {
    const dispatch=useDispatch();
    const cartdata=useSelector((state)=>state.value)
    const product=[
        {id:1,productname:"car",price:"10,00,000",image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfja1vqUKy9G5f5iDYgerpJIc9XIo5ePfsNA&s"},
        {id:2,productname:"bike",price:"2,00,000",image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdXE55THweUtTDWHUza8xNbnbIYMMCjfMn2g&s"},
        {id:3,productname:"Mobile",price:"70,000",image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0A3-_qLb16U3_FBk7rOkYBuuxJWG_P93i4PwxvAcoi180MY-jODeS0CXmPSqnnPFZbdw&usqp=CAU"},
        {id:4,productname:"Tv",price:"64,000",image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTywAPFzBMFRcNEXhYRViCh8eI13BrFYR2uXA&s"},
        {id:5,productname:"Fridge",price:"1,00,000",image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5JwRriGdird-XQH3QVFDtdWLHb54iy6MTug&s"},

    ]
    console.log(cartdata);
    
      return (
        <>
    <div style={{backgroundColor:"lavender" ,padding:"20px" ,border:"50px", borderRadius:"50px" }}>
        {
      product.map((value,id)=>(
        <div style={{backgroundColor:"lightpink" ,borderRadius:"150px", margin:"50px", border:"20px", padding:"50px",textAlign:"center"}}
         key={id}>{value.productname} = {value.price}<br></br> <br></br><img src={value.image}/>
         <br></br>
         <br></br>
         
         
         <button onClick={()=>dispatch(addToCart(value))}><strong>Add to Cart</strong></button>
         <button  onClick={()=>dispatch(removeFromCart(value))}><strong>Remove</strong></button>
        </div>
      ))
    }
    <h2>Cart items</h2>
        {cartdata && cartdata.length>0?(
          cartdata.map((item,index)=>(
          <div key={index} style={{border:"1px solid black",margin:"5px",padding:"5px",borderRadius:"5px"}}>
          {item.id}:
          {item.production}-${item.price}
          </div>
        )))
      :(
        <p>No items in cart</p>
      )}
       
    </div>
    </>
  )
}

export default Ui
