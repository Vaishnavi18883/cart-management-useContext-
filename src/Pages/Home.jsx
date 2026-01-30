import React from 'react'
import CartSummary from '../Components/CartSummary'
import ProductList from '../Components/ProductList'



function Home() {
  return (
    <div>
      <h1>Welcome To MYShop</h1>
      
      <ProductList/>
      <CartSummary/>
    
    </div>
  )
}

export default Home