import React from 'react'
import ProductCard from './ProductCard'
import { products } from '../data/products'

const Prodlist = () => {
  return (
    <div>
    <div>
       {
        products.map((p)=>{
            return(
                <ProductCard id = {p.id} name = {p.name} price= {p.price}/>
            )
        })
       }
    </div>
    </div>
  )
}

export default Prodlist