import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export default function CategoryProducts() {

  const { slug } = useParams()
  const [products, setProducts] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch(`https://dummyjson.com/products/category/${slug}`)
      const apiData = await res.json()
      setProducts(apiData.products)
    }
    fetchData()
  }, [slug])

  return (
    <div className="container mt-5"  
        style={{
        background: "linear-gradient(120deg, #334155, #3b82f6, #7dd3fc)",
        minHeight: "100vh",
        padding: "20px",
        borderRadius: "10px"
      }}>

      <h3 className="mb-4 text-capitalize">{slug} Products</h3>

      <div className="row">

        {products.map((p) => (
          <div className="col-lg-3 mb-4" key={p.id}>

            <div className="card h-100 shadow-sm">

              <img src={p.images[0]} className="card-img-top" style={{ height: "200px", objectFit: "contain" }} />

              <div className="card-body">
                <h6>{p.title}</h6>
                <p>₹{p.price}</p>
              </div>

            </div>

          </div>
        ))}

      </div>

    </div>
  )
}