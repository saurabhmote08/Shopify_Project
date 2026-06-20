import React, { useContext } from 'react'
import { WishlistContext } from './WishlistContext'

export default function Wishlist() {

  const { wishlist, clearWishlist } = useContext(WishlistContext)

  return (
    <div className="container my-5">

      <h1 className="text-center mb-4">My Wishlist</h1>

      {wishlist.length === 0 ? (
        <h4 className="text-center">Wishlist is empty</h4>
      ) : (
        <>
          <div className="row g-4">

            {wishlist.map((item) => (
              <div className="col-md-6 col-lg-4 col-xl-3" key={item.id}>
                <div className="card h-100 shadow-sm">

                  <img
                    src={item.images[0]}
                    className="card-img-top"
                    alt={item.title}
                    style={{ height: '250px', objectFit: 'contain' }}
                  />

                  <div className="card-body">
                    <h6>{item.title}</h6>
                  </div>

                </div>
              </div>
            ))}

          </div>

          {/* Clear Wishlist Button */}
          <div className="text-center mt-5">
            <button
              className="btn btn-danger px-4"
              onClick={clearWishlist}
            >
              Clear Wishlist 
            </button>
          </div>
        </>
      )}

    </div>
  )
}