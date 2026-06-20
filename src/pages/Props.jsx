import React from 'react'
import Card from './Card'
import { FaShoppingCart } from "react-icons/fa";

export default function Props() {
  return (
    <div className='mt-5 pt-5 d-flex gap-4'>

      <Card 
        title="Essence Mascara Lash Princess" 
        img="https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp"
      >
        <p>
          Beauty <br/>
          Rating: 2.56 <br/>
          ₹899 <del>₹999</del> (-10%)
        </p>
        <FaShoppingCart />
      </Card>

      <Card 
        title="Essence Mascara Lash Princess" 
        img="https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp"
      >
        <p>
          Beauty <br/>
          Rating: 2.56 <br/>
          ₹899 <del>₹999</del> (-10%)
        </p>
        <FaShoppingCart />
      </Card>

      <Card 
        title="Apple HomePod Mini Cosmic Grey" 
        img="https://cdn.dummyjson.com/product-images/mobile-accessories/apple-homepod-mini-cosmic-grey/thumbnail.webp"
      >
        <p>
          Mobile Accessories <br/>
          Rating: 4.62 <br/>
          ₹6,799 <del>₹8,299</del> (-18%)
        </p>
        <FaShoppingCart />
      </Card>

    </div>
  )
}