import { useState } from "react";
import { cartContexts } from "./CartContexts";
import { products } from "../data/products";

export const CartProvider = (({children})=>{
    const [cart,setCart]= useState([])//empty array
    console.log(cart);
    
     const addToCart = (product) => {
        setCart((prev) => {
            const exist = prev.find((item) => item.id === product.id);

            if (exist) {
                // increase qty
                return prev.map((item) =>
                    item.id === product.id
                        ? { ...item, qty: item.qty + 1 }
                        : item
                );
            }

        
            return [...prev, { ...product, qty: 1 }];
        });
           
    }
    const removeFromCart = ((id)=>{
        setCart((prev)=>{
          return  prev.filter((item)=>item.id!==id)
        })


    })
    const clearcart = (()=>{
        setCart([])
    })


    const changeQuntity = ((id,qty)=>{
       setCart((prev)=>
    prev.map((item)=>
        item.id === id? {...item,qty}:item

    )
    )
    })

return(
    <cartContexts.Provider value={{addToCart,cart,removeFromCart,clearcart,changeQuntity }}>
     {children}
    </cartContexts.Provider>
)
})