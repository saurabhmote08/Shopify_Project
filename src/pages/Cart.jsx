import React, { useContext } from 'react'
import { CartContext } from './CartContext'

export default function Cart() {

  const { cart, clearCart } = useContext(CartContext)

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(120deg, #334155, #3b82f6, #7dd3fc)",
        padding: "40px 0"
      }}
    >

      <div className="container">

        {/* Heading */}
        <div className="text-center text-white mb-4">
          <h1 className="fw-bold"></h1>
        </div>

        {
          cart.length === 0 ? (
            <p className='text-center fs-4 text-white'>Cart is empty</p>
          ) : (
            <>
              <div className="row">
                {
                  cart.map((v, i) => {

                    const indianPrice = Math.round(v.price * 92)
                    const formattedPrice = new Intl.NumberFormat("en-IN").format(indianPrice)

                    return (
                      <div className="col-md-6 col-lg-4 mb-4" key={i}>

                        {/* MODERN CARD */}
                        <div
                          className="card shadow-lg text-center"
                          style={{
                            borderRadius: "15px",
                            border: "none",
                            background: "linear-gradient(135deg, #ffffff, #e0f2fe)",
                            padding: "15px",
                            transition: "0.3s"
                          }}
                        >

                          {/* IMAGE */}
                          <img
                            src={v.images[0]}
                            alt=""
                            style={{
                              height: "120px",
                              objectFit: "contain",
                              marginBottom: "10px"
                            }}
                          />

                          {/* TITLE */}
                          <h6 style={{ fontWeight: "bold", color: "#1e40af" }}>
                            {v.title}
                          </h6>

                          {/* PRICE */}
                          <h6 style={{ color: "green" }}>
                            ₹ {formattedPrice}
                          </h6>

                        </div>

                      </div>
                    )
                  })
                }
              </div>

              {/* BUTTON */}
              <div className='text-center mt-4'>
                <button
                  className='btn'
                  onClick={clearCart}
                  style={{
                    background: "linear-gradient(135deg, #ef4444, #f87171)",
                    color: "#fff",
                    border: "none",
                    borderRadius: "10px",
                    padding: "10px 20px"
                  }}
                >
                  Clear Cart
                </button>
              </div>

            </>
          )
        }

      </div>

    </div>
  )
}