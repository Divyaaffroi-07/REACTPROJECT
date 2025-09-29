import React from 'react'
import { ADD_TO_CART } from './CartAction'
import { REMOVE_FROM_CART } from './CartAction'
    const initial={
        value:[]
    }
const CartReducer = (state=initial,action) => {
    switch(action.type){
        case ADD_TO_CART:
            return {
                ...state,value:[...state.value,action.payload]
            }
        case REMOVE_FROM_CART:
            return{
                ...state,value: state.value.filter((value)=>value.id !== action.payload.id)
            }
        default:
            return state;
    }


}

export default CartReducer
