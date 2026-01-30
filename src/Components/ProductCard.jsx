import React, { useContext } from 'react'
import { cartContexts } from '../Context/CartContexts'

const ProductCard = (props) => {
    const {addToCart} = useContext(cartContexts)
  return (
    <div>
    <div className='card'>
        <h3>{props.name}</h3>
        <p>{props.price}</p>
        <button onClick={()=> addToCart(props)}>Add to cart</button>
    </div>
    
    </div>
  )
}

export default ProductCard