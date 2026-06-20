import React, { createContext, useState } from "react";

export const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {

  const [wishlist, setWishlist] = useState([]);

  // Add to wishlist
  const addToWishlist = (product) => {
    setWishlist([...wishlist, product]);
  };

  // Clear wishlist
  const clearWishlist = () => {
    setWishlist([]);
  };

  return (
    <WishlistContext.Provider value={{ wishlist, addToWishlist, clearWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};