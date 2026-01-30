import React, { useContext } from 'react'
import { cartContexts } from '../Context/CartContexts'

const Cart = () => {
    const {cart,removeFromCart,clearcart,changeQuntity }= useContext(cartContexts)


    const Total = cart.reduce( (acc,item)=> acc+item.price*item.qty,
    0)
  return (
    <div>
<h2>cart</h2>
{
cart.map((item)=>(
 <div>
    <h4>{item.name}</h4>
    <p>{item.price}</p>
    <input 
    type="number"
     min="1" 
     value={item.qty}
     onChange={(e)=> changeQuntity (item.id,Number(e.target.value))} />

    <button onClick={()=> removeFromCart(item.id)}>Remove</button>

 </div>
))

}
<p>Total : ${Total}</p>
<button onClick={()=> clearcart()}> clear Cart</button>

    </div>
  )
}

export default Cart