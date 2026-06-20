// main.jsx

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.bundle.min.js"

import { CartProvider } from './pages/CartContext.jsx'
import { WishlistProvider } from './pages/WishlistContext.jsx'
import Home from './pages/Home.jsx'
import { SearchProvider } from './pages/SearchContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <WishlistProvider>
      <CartProvider>
      <SearchProvider>  
        <App />
      </SearchProvider>   
      </CartProvider>
    </WishlistProvider>
  </StrictMode>
)