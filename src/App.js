import React from 'react'
import Prodlist from './Components/Prodlist'
import ProductCard from './Components/ProductCard'
import Cart from './Components/Cart'

const App = () => {
  return (
    <div>
      <Prodlist/>
      <ProductCard/>
      <Cart/>
    </div>
  )
}

export default App