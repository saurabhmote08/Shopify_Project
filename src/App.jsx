// App.jsx

import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

import { BrowserRouter, Route, Routes } from 'react-router-dom'

import Products from './pages/Products'

import Home from './pages/Home'
import Props from './pages/Props'
import Categories from './pages/Categories'
import ProductDetailPage from './pages/ProductDetailPage'
import { CartContext } from './pages/CartContext'
import Cart from './pages/Cart'
import Users from './components/Users'
import Login from './pages/Login'
import DeleteUser from './pages/Delete'
import Register from './pages/Register'
import CategoryProducts from './pages/CategoryProducts'
import Wishlist from './pages/Wishlist'
import { WishlistContext } from './pages/WishlistContext'




export default function App() {
  return (
    <div>
      <BrowserRouter>
         <Navbar/>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/products' element={ <Products />} />
          <Route path='/categories' element={<Categories/>}/> 
          <Route path='/cartcontext' element={<CartContext/>}/>
          <Route path='/cart' element={<Cart/>}/>
         <Route path='/props' element={<Props/>} />
         <Route path='/detailpage/:id' element={<ProductDetailPage/>}/>
         <Route path='/users'element={<Users/>}/>
         <Route path='/login'element={<Login/>}/>
         <Route path='/delete'element={<DeleteUser/>}/>
         <Route path='/register'element={<Register/>}/>
         <Route path='/category/:slug'element={<CategoryProducts/>}/>
         <Route path='/wishlist'element={<Wishlist/>}/>
         <Route path='/wishlistcontext'element={<WishlistContext/>}/>
        </Routes>
        <Footer/>
      </BrowserRouter>
    </div>
  );
}



