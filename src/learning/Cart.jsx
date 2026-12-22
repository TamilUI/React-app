import React, { useState } from 'react';
export const Cart = () => {

  const [cartCount , setCartCount] = useState(0);
  const handleclick = () => {
    setCartCount(cartCount + 1);
  };
  const diya = "code";
  return (
    <div>
      <h2>Cart</h2>
      <p>Items in cart: {cartCount}</p>
      <button onClick={handleclick}>Add to Cart <span className={diya}> {cartCount} </span>   </button>
    </div>
  )
}
