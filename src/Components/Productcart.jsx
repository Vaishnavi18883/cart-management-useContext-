import React from 'react'
import { useCart } from '../Context/CartContext'

function Productcart({product}) {
  const {addToCart} = useCart();
  return (
    <div
    style={{
        border: '1px solid #ccc',
        padding: '15px',
        borderRadius: '8px',
        width: '200px',
        textAlign: 'center',
        boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
      }}>
        <img src={product.image} alt="" style={{ width: '60%' }}/>
       <h4>{product.name}</h4>
       <p>₹{product.price}</p>
       <button onClick={()=> addToCart(product)}>Add to Cart</button>
    </div>
  )
}

export default Productcart