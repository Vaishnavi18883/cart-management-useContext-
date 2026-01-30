import React from 'react'
import { useCart } from '../Context/CartContext'

function Navbar() {
  const {cart} = useCart()
  return (
    <div>
    <nav  style={{
         background: 'rgb(192, 192, 192)',
        color: 'black',
        padding: '10px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
    }}>
        <h2> MyShop</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <button>Cart: {cart.length} items</button>

        <>
            <p>Hello, username </p>
            <button style={{background : '#1d84eaff'}}>Logout</button>
          </>

          <button style={{background : '#1d84eaff'}}>Login</button>
      </div>
    </nav>

    </div>
  )
}

export default Navbar;