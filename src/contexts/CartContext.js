import React, { createContext, useState, useEffect } from 'react';
export const CartContext = createContext();
const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const addToCart = (product , id)=>{
    // add new item to cart
    const newItem = {...product , amount : 1 };
    const cartItem = cart.find((item) => item.id === id);
    if(cartItem){
      const newCart = []
    } else {

    }
  }
  return <CartContext.Provider value={{addToCart}}> {children} </CartContext.Provider>;
};

export default CartProvider;
