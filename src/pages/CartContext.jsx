import { createContext, useEffect, useState } from "react";

export const CartContext = createContext()

export function CartProvider({children}){
    const [cart,setCart]=useState(()=>{
        try {
            const stored = localStorage.getItem("cart")
            return stored ? JSON.parse(stored) : []
        } catch (error) {
            return []
        }
    })

    useEffect(()=>{
        localStorage.setItem("cart",JSON.stringify(cart))
    },[cart])

    const addToCart  =(item) =>{
        const exists = cart.some((i)=>  i.id === item.id)

        if(exists){
            alert("Already in cart")
            return
        }
        setCart([...cart,{...item,quantity:1}])
    }

    const clearCart = () => setCart([])

    return(
        <CartContext.Provider  value={{cart,addToCart,clearCart}}>
{children}
        </CartContext.Provider>
    )
}