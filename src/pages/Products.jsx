// import React, { useContext, useEffect, useState } from 'react'
// import { Link } from 'react-router-dom'
// import { CartContext } from './CartContext'
// import { useSearch } from './SearchContext'

// export default function Product() {

//     const [data, setData] = useState([])
//     const { addToCart } = useContext(CartContext)
//     const { searchQuery } = useSearch()

//     useEffect(() => {
//         const fetchData = async () => {
//             const res = await fetch("https://dummyjson.com/products?limit=50")
//             const apiData = await res.json()
//             setData(apiData.products)
//         }
//         fetchData()
//     }, [])

//     const filteredData = data.filter(product =>
//         product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
//         product.category.toLowerCase().includes(searchQuery.toLowerCase())
//     )

//     return (
//         <div style={{ background: "linear-gradient(120deg, #334155, #3b82f6, #7dd3fc)", minHeight: "100vh" }}>

//             {/* Heading Section */}
//             <div className="container py-5 text-center text-white">
//                 <h1 className="fw-bold">All Products</h1>
//             </div>

//             {/* Products Section */}
//             <div className="container pb-5">
//                 <div className="row g-4">

//                     {filteredData.length === 0 ? (
//                         <div className="text-white text-center py-5 w-100">
//                             <h4>No products found for "{searchQuery}"</h4>
//                         </div>
//                     ) : filteredData.map((product) => {

//                         const indianPrice = Math.round(product.price * 83)
//                         const formattedPrice = new Intl.NumberFormat("en-IN").format(indianPrice)

//                         return (
//                             <div className="col-md-6 col-lg-4 col-xl-3" key={product.id}>

//                                 <div className="card border-0 shadow-lg rounded-4 overflow-hidden h-100">

//                                     {/* Image Gradient */}
//                                     <div style={{ background: "linear-gradient(to right,#f1f5f9,#ffffff)" }} className="p-3 text-center">
//                                         <Link to={`/detailpage/${product.id}`}>
//                                             <img
//                                                 src={product.images[0]}
//                                                 className="img-fluid"
//                                                 alt={product.title}
//                                                 style={{ height: '220px', objectFit: 'contain' }}
//                                             />
//                                         </Link>
//                                     </div>

//                                     <div className="card-body d-flex flex-column">

//                                         <p className="text-muted small mb-1">{product.category}</p>

//                                         <h6 className="card-title fw-semibold">{product.title}</h6>

//                                         <p className="card-text text-muted small text-truncate">
//                                             {product.description}
//                                         </p>

//                                         <div className="mt-auto">

//                                             <h5 className="text-success fw-bold">
//                                                 ₹ {formattedPrice}
//                                             </h5>

//                                             <p className="small text-muted mb-2">
//                                                 Rating: {product.rating} ⭐
//                                             </p>

//                                             <button
//                                                 className="btn w-100"
//                                                 style={{
//                                                     background: "linear-gradient(135deg,#1e3a8a,#38bdf8)",
//                                                     color: "white",
//                                                     border: "none",
//                                                     borderRadius: 4
//                                                 }}
//                                                 onClick={() => addToCart({ ...product, quantity: 1 })}
//                                             >
//                                                 Add To Cart
//                                             </button>

//                                         </div>

//                                     </div>
//                                 </div>

//                             </div>
//                         )
//                     })}

//                 </div>
//             </div>
//         </div>
//     )
// }






// import React, { useContext, useEffect, useState } from 'react'
// import { Link } from 'react-router-dom'
// import { CartContext } from './CartContext'
// import { useSearch } from './SearchContext'

// export default function Product() {

//     const [data, setData] = useState([])

//     const [showModal, setShowModal] = useState(false)

//     const { addToCart } = useContext(CartContext)
//     const { searchQuery } = useSearch()

//     useEffect(() => {
//         const fetchData = async () => {
//             const res = await fetch("https://dummyjson.com/products?limit=50")
//             const apiData = await res.json()
//             setData(apiData.products)
//         }
//         fetchData()
//     }, [])

//     const filteredData = data.filter(product =>
//         product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
//         product.category.toLowerCase().includes(searchQuery.toLowerCase())
//     )

//     return (
//         <div style={{
//             background: "linear-gradient(120deg, #334155, #3b82f6, #7dd3fc)",
//             minHeight: "100vh"
//         }}>

//             {/* Heading */}
//             <div className="container py-5 text-center text-white">
//                 <h1 className="fw-bold">All Products</h1>
//             </div>

//             {/* Products */}
//             <div className="container pb-5">
//                 <div className="row g-4">

//                     {filteredData.length === 0 ? (
//                         <div className="text-white text-center py-5 w-100">
//                             <h4>No products found for "{searchQuery}"</h4>
//                         </div>
//                     ) : filteredData.map((product) => {

//                         const indianPrice = Math.round(product.price * 83)
//                         const formattedPrice = new Intl.NumberFormat("en-IN").format(indianPrice)

//                         return (
//                             <div className="col-md-6 col-lg-4 col-xl-3" key={product.id}>

//                                 <div className="card border-0 shadow-lg rounded-4 overflow-hidden h-100">

//                                     {/* Image */}
//                                     <div
//                                         className="p-3 text-center"
//                                         style={{
//                                             background: "linear-gradient(to right,#f1f5f9,#ffffff)"
//                                         }}
//                                     >
//                                         <Link to={`/detailpage/${product.id}`}>
//                                             <img
//                                                 src={product.images[0]}
//                                                 className="img-fluid"
//                                                 alt={product.title}
//                                                 style={{ height: '220px', objectFit: 'contain' }}
//                                             />
//                                         </Link>
//                                     </div>

//                                     <div className="card-body d-flex flex-column">

//                                         <p className="text-muted small mb-1">
//                                             {product.category}
//                                         </p>

//                                         <h6 className="fw-semibold">
//                                             {product.title}
//                                         </h6>

//                                         <p className="text-muted small text-truncate">
//                                             {product.description}
//                                         </p>

//                                         <div className="mt-auto">

//                                             <h5 className="text-success fw-bold">
//                                                 ₹ {formattedPrice}
//                                             </h5>

//                                             <p className="small text-muted mb-2">
//                                                 Rating: {product.rating} ⭐
//                                             </p>

//                                             <button
//                                                 className="btn w-100"
//                                                 style={{
//                                                     background: "linear-gradient(135deg,#1e3a8a,#38bdf8)",
//                                                     color: "white",
//                                                     border: "none",
//                                                     borderRadius: 6
//                                                 }}
//                                                 onClick={() => {
//                                                     addToCart({ ...product, quantity: 1 })
//                                                     setShowModal(true)

//                                                     setTimeout(() => {
//                                                         setShowModal(false)
//                                                     }, 2000)
//                                                 }}
//                                             >
//                                                 Add To Cart
//                                             </button>

//                                         </div>

//                                     </div>
//                                 </div>

//                             </div>
//                         )
//                     })}

//                 </div>
//             </div>

//             {/* ✅ Bootstrap Center Modal */}
//             {showModal && (
//                 <>
//                     <div className="modal fade show d-block" tabIndex="-1">
//                         <div className="modal-dialog modal-dialog-centered">
//                             <div className="modal-content text-center shadow-lg rounded-4">

//                                 <div className="modal-body">
//                                     <h5 className="text-success">
//                                         ✅ Product Added to Cart!
//                                     </h5>
//                                 </div>

//                             </div>
//                         </div>
//                     </div>

//                     {/* Backdrop */}
//                     <div className="modal-backdrop fade show"></div>
//                 </>
//             )}

//         </div>
//     )
// }








import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from './CartContext'
import { useSearch } from './SearchContext'

export default function Product() {

    const [data, setData] = useState([])
    const [showModal, setShowModal] = useState(false)
    const [selectedSizes, setSelectedSizes] = useState({})
    const [expandedHighlights, setExpandedHighlights] = useState({})

    const { addToCart } = useContext(CartContext)
    const { searchQuery } = useSearch()

    useEffect(() => {
        const fetchData = async () => {
            const res = await fetch("https://dummyjson.com/products?limit=50")
            const apiData = await res.json()
            setData(apiData.products)
        }
        fetchData()
    }, [])

    const filteredData = data.filter(product =>
        product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
    )

    // Generate fake MRP (original price before discount)
    const getMRP = (price, discountPercentage) => {
        return Math.round((price / (1 - discountPercentage / 100)) * 83)
    }

    // Map category to size options
    const getSizes = (category) => {
        if (['womens-shoes', 'mens-shoes', 'womens-bags', 'mens-watches', 'womens-watches', 'womens-jewellery'].includes(category)) {
            return ['S', 'M', 'L', 'XL']
        }
        if (['smartphones', 'laptops', 'tablets'].includes(category)) {
            return ['64GB', '128GB', '256GB']
        }
        return null
    }

    // Toggle highlights expansion per card
    const toggleHighlights = (id) => {
        setExpandedHighlights(prev => ({ ...prev, [id]: !prev[id] }))
    }

    // Select size per product card
    const handleSizeSelect = (productId, size) => {
        setSelectedSizes(prev => ({ ...prev, [productId]: size }))
    }

    // Rating color
    const getRatingColor = (rating) => {
        if (rating >= 4.5) return '#2e7d32'
        if (rating >= 3.5) return '#388e3c'
        if (rating >= 2.5) return '#f57c00'
        return '#c62828'
    }

    return (
        <div style={{
            background: "linear-gradient(120deg, #334155, #3b82f6, #7dd3fc)",
            minHeight: "100vh"
        }}>

            {/* Heading */}
            <div className="container py-5 text-center text-white">
                <h1 className="fw-bold">All Products</h1>
            </div>

            {/* Products */}
            <div className="container pb-5">
                <div className="row g-4">

                    {filteredData.length === 0 ? (
                        <div className="text-white text-center py-5 w-100">
                            <h4>No products found for "{searchQuery}"</h4>
                        </div>
                    ) : filteredData.map((product) => {

                        const indianPrice = Math.round(product.price * 83)
                        const formattedPrice = new Intl.NumberFormat("en-IN").format(indianPrice)
                        const mrp = getMRP(product.price, product.discountPercentage)
                        const formattedMRP = new Intl.NumberFormat("en-IN").format(mrp)
                        const sizes = getSizes(product.category)
                        const selectedSize = selectedSizes[product.id]
                        const isExpanded = expandedHighlights[product.id]
                        const ratingColor = getRatingColor(product.rating)

                        return (
                            <div className="col-md-6 col-lg-4 col-xl-3" key={product.id}>

                                <div className="card border-0 shadow-lg rounded-4 overflow-hidden h-100">

                                    {/* Image */}
                                    <div
                                        className="p-3 text-center position-relative"
                                        style={{ background: "linear-gradient(to right,#f1f5f9,#ffffff)" }}
                                    >
                                        {/* Discount badge */}
                                        {product.discountPercentage > 0 && (
                                            <span
                                                className="position-absolute top-0 start-0 m-2 px-2 py-1 rounded-pill"
                                                style={{
                                                    background: '#fff3e0',
                                                    color: '#e65100',
                                                    fontSize: '11px',
                                                    fontWeight: 600,
                                                    border: '1px solid #ffcc80'
                                                }}
                                            >
                                                {Math.round(product.discountPercentage)}% off
                                            </span>
                                        )}

                                        <Link to={`/detailpage/${product.id}`}>
                                            <img
                                                src={product.images[0]}
                                                className="img-fluid"
                                                alt={product.title}
                                                style={{ height: '200px', objectFit: 'contain' }}
                                            />
                                        </Link>
                                    </div>

                                    <div className="card-body d-flex flex-column p-3">

                                        {/* Category */}
                                        <p className="text-muted small mb-1 text-capitalize">
                                            {product.category.replace(/-/g, ' ')}
                                        </p>

                                        {/* Title */}
                                        <h6 className="fw-semibold mb-1" style={{ fontSize: '13.5px' }}>
                                            {product.title}
                                        </h6>

                                        {/* Description */}
                                        <p className="text-muted small text-truncate mb-2">
                                            {product.description}
                                        </p>

                                        {/* Rating pill */}
                                        <div className="d-flex align-items-center gap-2 mb-2">
                                            <span
                                                className="px-2 py-1 rounded-pill d-flex align-items-center gap-1"
                                                style={{
                                                    background: ratingColor,
                                                    color: '#fff',
                                                    fontSize: '12px',
                                                    fontWeight: 600
                                                }}
                                            >
                                                ★ {product.rating}
                                            </span>
                                            <span className="text-muted" style={{ fontSize: '12px' }}>
                                                {(product.stock * 12).toLocaleString('en-IN')} ratings
                                            </span>
                                        </div>

                                        {/* Price row */}
                                        <div className="d-flex align-items-baseline gap-2 mb-2">
                                            <h5 className="text-success fw-bold mb-0">
                                                ₹{formattedPrice}
                                            </h5>
                                            <span className="text-muted text-decoration-line-through" style={{ fontSize: '13px' }}>
                                                ₹{formattedMRP}
                                            </span>
                                        </div>

                                        {/* Size selector */}
                                        {sizes && (
                                            <div className="mb-2">
                                                <p className="text-muted mb-1" style={{ fontSize: '12px', fontWeight: 500 }}>
                                                    SELECT SIZE
                                                </p>
                                                <div className="d-flex flex-wrap gap-1">
                                                    {sizes.map(size => (
                                                        <button
                                                            key={size}
                                                            onClick={() => handleSizeSelect(product.id, size)}
                                                            style={{
                                                                border: selectedSize === size
                                                                    ? '1.5px solid #6c47d4'
                                                                    : '1px solid #dee2e6',
                                                                borderRadius: '20px',
                                                                padding: '3px 12px',
                                                                fontSize: '12px',
                                                                color: selectedSize === size ? '#6c47d4' : '#495057',
                                                                background: selectedSize === size ? '#f3f0fd' : 'white',
                                                                cursor: 'pointer'
                                                            }}
                                                        >
                                                            {size}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {/* Product Highlights */}
                                        <div
                                            className="rounded-3 mb-2"
                                            style={{
                                                background: '#f8f9fa',
                                                border: '1px solid #e9ecef',
                                                padding: '10px 12px'
                                            }}
                                        >
                                            <div
                                                className="d-flex justify-content-between align-items-center"
                                                style={{ cursor: 'pointer' }}
                                                onClick={() => toggleHighlights(product.id)}
                                            >
                                                <span style={{ fontSize: '13px', fontWeight: 600, color: '#212529' }}>
                                                    Product Highlights
                                                </span>
                                                <span style={{ fontSize: '14px', color: '#6c757d' }}>
                                                    {isExpanded ? '▲' : '▼'}
                                                </span>
                                            </div>

                                            {isExpanded && (
                                                <div
                                                    className="mt-2"
                                                    style={{
                                                        display: 'grid',
                                                        gridTemplateColumns: '1fr 1fr',
                                                        gap: '8px 12px'
                                                    }}
                                                >
                                                    <div>
                                                        <p className="mb-0" style={{ fontSize: '11px', color: '#6c757d' }}>Brand</p>
                                                        <p className="mb-0 fw-semibold" style={{ fontSize: '12.5px' }}>{product.brand || 'N/A'}</p>
                                                    </div>
                                                    <div>
                                                        <p className="mb-0" style={{ fontSize: '11px', color: '#6c757d' }}>Category</p>
                                                        <p className="mb-0 fw-semibold text-capitalize" style={{ fontSize: '12.5px' }}>
                                                            {product.category.replace(/-/g, ' ')}
                                                        </p>
                                                    </div>
                                                    <div>
                                                        <p className="mb-0" style={{ fontSize: '11px', color: '#6c757d' }}>Stock</p>
                                                        <p
                                                            className="mb-0 fw-semibold"
                                                            style={{
                                                                fontSize: '12.5px',
                                                                color: product.stock < 10 ? '#c62828' : '#2e7d32'
                                                            }}
                                                        >
                                                            {product.stock < 10 ? `Only ${product.stock} left!` : `${product.stock} units`}
                                                        </p>
                                                    </div>
                                                    <div>
                                                        <p className="mb-0" style={{ fontSize: '11px', color: '#6c757d' }}>SKU</p>
                                                        <p className="mb-0 fw-semibold" style={{ fontSize: '12.5px' }}>
                                                            #{product.id.toString().padStart(6, '0')}
                                                        </p>
                                                    </div>
                                                    {product.weight && (
                                                        <div>
                                                            <p className="mb-0" style={{ fontSize: '11px', color: '#6c757d' }}>Weight</p>
                                                            <p className="mb-0 fw-semibold" style={{ fontSize: '12.5px' }}>{product.weight} kg</p>
                                                        </div>
                                                    )}
                                                    {product.warrantyInformation && (
                                                        <div>
                                                            <p className="mb-0" style={{ fontSize: '11px', color: '#6c757d' }}>Warranty</p>
                                                            <p className="mb-0 fw-semibold" style={{ fontSize: '12.5px' }}>{product.warrantyInformation}</p>
                                                        </div>
                                                    )}
                                                    {product.shippingInformation && (
                                                        <div className="col-span-2" style={{ gridColumn: '1 / -1' }}>
                                                            <p className="mb-0" style={{ fontSize: '11px', color: '#6c757d' }}>Shipping</p>
                                                            <p className="mb-0 fw-semibold" style={{ fontSize: '12.5px' }}>{product.shippingInformation}</p>
                                                        </div>
                                                    )}
                                                    {product.returnPolicy && (
                                                        <div style={{ gridColumn: '1 / -1' }}>
                                                            <p className="mb-0" style={{ fontSize: '11px', color: '#6c757d' }}>Return policy</p>
                                                            <p className="mb-0 fw-semibold" style={{ fontSize: '12.5px' }}>{product.returnPolicy}</p>
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </div>

                                        {/* Add to Cart button */}
                                        <div className="mt-auto">
                                            <button
                                                className="btn w-100"
                                                style={{
                                                    background: "linear-gradient(135deg,#1e3a8a,#38bdf8)",
                                                    color: "white",
                                                    border: "none",
                                                    borderRadius: 6
                                                }}
                                                onClick={() => {
                                                    addToCart({ ...product, quantity: 1 })
                                                    setShowModal(true)
                                                    setTimeout(() => setShowModal(false), 2000)
                                                }}
                                            >
                                                Add To Cart
                                            </button>
                                        </div>

                                    </div>
                                </div>

                            </div>
                        )
                    })}

                </div>
            </div>

            {/* Success Modal */}
            {showModal && (
                <>
                    <div className="modal fade show d-block" tabIndex="-1">
                        <div className="modal-dialog modal-dialog-centered">
                            <div className="modal-content text-center shadow-lg rounded-4">
                                <div className="modal-body py-4">
                                    <div style={{ fontSize: '40px', marginBottom: '8px' }}>✅</div>
                                    <h5 className="text-success fw-bold mb-1">Added to Cart!</h5>
                                    <p className="text-muted small mb-0">Your item has been added successfully.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="modal-backdrop fade show"></div>
                </>
            )}

        </div>
    )
}
