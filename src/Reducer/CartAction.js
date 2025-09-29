

export const ADD_TO_CART="ADD_TO_CART";
 export const addToCart=(valuename)=>{
       return{
        type:ADD_TO_CART,
        payload:valuename
       }
    }



export const REMOVE_FROM_CART="REMOVE_FROM_CART";
 export const removeFromCart=(valuename)=>{
       return{
        type:REMOVE_FROM_CART,
        payload:valuename
       }
    }