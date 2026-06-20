// import React, { useEffect, useState, useContext } from 'react'
// import { FaTruck } from "react-icons/fa";
// import { RiMoneyDollarCircleLine } from "react-icons/ri";
// import { TbRosetteDiscount } from "react-icons/tb";
// import { MdOutlineSupportAgent } from "react-icons/md";
// import { WishlistContext } from './WishlistContext'

// export default function Home() {

//   const [data, setData] = useState([])

//   // wishlist context
//   const { addToWishlist } = useContext(WishlistContext)

//   useEffect(() => {
//     const fetchData = async () => {
//       const res = await fetch("https://dummyjson.com/products?limit=100")
//       const apiData = await res.json()
//       setData(apiData.products)
//     }
//     fetchData()
//   }, [])

//   return (
//     <>
//       {/* Hero Section */}
//       <div className='container-fluid py-5' style={{ background: "#C3D5DE" }}>
//         <div className="container">
//           <div className="row align-items-center">

//             <div className="col-lg-6">
//               <h5 className="mb-3">Starting At ₹ 10,0000</h5>
//               <h1 className="mb-3">
//                 The best notebook <br /> collection of 2025
//               </h1>
//               <h3 className="mb-4">
//                 Exclusive offer <span style={{ color: 'red' }}> -10% </span>off this week
//               </h3>

//               <button className="btn btn-dark px-4 py-2">
//                 Shop Now
//               </button>
//             </div>

//             <div className="col-lg-6">
//               <img
//                 src="https://shopify-xrh7.onrender.com/hero.png"
//                 className='w-100'
//                 alt="Laptop Banner"
//               />
//             </div>

//           </div>
//         </div>
//       </div>

//       {/* Icons Section */}
//       <div className="container text-center my-5">
//         <div className="row">

//           <div className="col-md-3 p-3">
//             <FaTruck size={35} />
//             <h6 className="mt-2">Free Delivery</h6>
//           </div>

//           <div className="col-md-3 p-3">
//             <RiMoneyDollarCircleLine size={35} />
//             <h6 className="mt-2">Member Discount</h6>
//           </div>

//           <div className="col-md-3 p-3">
//             <TbRosetteDiscount size={35} />
//             <h6 className="mt-2">Return & Refund</h6>
//           </div>

//           <div className="col-md-3 p-3">
//             <MdOutlineSupportAgent size={35} />
//             <h6 className="mt-2">Support 24/7</h6>
//           </div>

//         </div>
//       </div>

//       {/* Trending Products */}
//       <h1 className="text-center">Trending Products</h1>

//       <div className="container my-5">
//         <div className="row g-4">

//           {data.map((product) => {

//             // USD → INR
//             const indianPrice = Math.round(product.price * 32)
//             const formattedPrice = new Intl.NumberFormat("en-IN").format(indianPrice)

//             return (
//               <div className="col-md-6 col-lg-4 col-xl-3" key={product.id}>
//                 <div className="card h-100 shadow-sm">

//                   <img
//                     src={product.images[0]}
//                     className="card-img-top"
//                     alt={product.title}
//                     style={{ height: '250px', objectFit: 'contain' }}
//                   />

//                   <div className="card-body d-flex flex-column">

//                     <p className="text-muted small">{product.category}</p>

//                     <h6 className="card-title">{product.title}</h6>

//                     <div className="mt-auto">

//                       {/* Indian Price */}
//                       <h5 style={{ color: "green" }}>
//                         ₹ {formattedPrice}
//                       </h5>

//                       <p>Rating: {product.rating} ⭐</p>

//                       <button className="btn btn-primary w-100 mb-2">
//                         Buy Now
//                       </button>

//                       {/* Wishlist Button */}
//                       <button
//                         className="btn btn-outline-danger w-100"
//                         onClick={() => addToWishlist(product)}
//                       >
//                         ❤️ Add to Wishlist
//                       </button>

//                     </div>

//                   </div>
//                 </div>
//               </div>
//             )
//           })}

//         </div>
//       </div>
//     </>
//   )
// }




// import React, { useEffect, useState } from 'react'
// import { FaTruck } from "react-icons/fa";
// import { RiMoneyDollarCircleLine } from "react-icons/ri";
// import { TbRosetteDiscount } from "react-icons/tb";
// import { MdOutlineSupportAgent } from "react-icons/md";

// export default function Home() {

//   const [data, setData] = useState([])

//   useEffect(() => {
//     const fetchData = async () => {
//       const res = await fetch("https://dummyjson.com/products?limit=8")
//       const apiData = await res.json()
//       setData(apiData.products)
//     }
//     fetchData()
//   }, [])

//   return (
//     <>
//       {/* Hero Section with Gradient */}
//       <div
//         className='container-fluid py-5'
//         style={{
//           background: "linear-gradient(120deg, #0f172a, #1e3a8a, #38bdf8)",
//           color: "white"
//         }}
//       >
//         <div className="container">
//           <div className="row align-items-center">

//             <div className="col-lg-6">
//               <span className="badge bg-light text-dark mb-3 px-3 py-2">New Collection 2025</span>

//               <h1 className="fw-bold mb-3" style={{ fontSize: "42px" }}>
//                 Modern Laptop <br /> Collection
//               </h1>

//               <p className="mb-4" style={{ color: "#e5e7eb" }}>
//                 Discover premium laptops with powerful performance, stylish design and best prices in India.
//               </p>

//               <button className="btn btn-light px-4 py-2 rounded-pill shadow">
//                 Shop Now
//               </button>
//             </div>

//             <div className="col-lg-6 text-center">
//               <img
//                 src="https://shopify-xrh7.onrender.com/hero.png"
//                 className='img-fluid'
//                 alt="Laptop Banner"
//                 style={{ maxHeight: "380px" }}
//               />
//             </div>

//           </div>
//         </div>
//       </div>

//       {/* Feature Icons with Gradient Cards */}
//       <div className="container my-5">
//         <div className="row text-center g-4">

//           <div className="col-md-3">
//             <div
//               className="p-4 rounded-4 h-100 text-white"
//               style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
//             >
//               <FaTruck size={32} />
//               <h6 className="mt-3 fw-semibold">Free Delivery</h6>
//               <p className="small mb-0">Fast delivery across India</p>
//             </div>
//           </div>

//           <div className="col-md-3">
//             <div
//               className="p-4 rounded-4 h-100 text-white"
//               style={{ background: "linear-gradient(135deg, #0ea5e9, #22c55e)" }}
//             >
//               <RiMoneyDollarCircleLine size={32} />
//               <h6 className="mt-3 fw-semibold">Best Price</h6>
//               <p className="small mb-0">Affordable and premium quality</p>
//             </div>
//           </div>

//           <div className="col-md-3">
//             <div
//               className="p-4 rounded-4 h-100 text-white"
//               style={{ background: "linear-gradient(135deg, #f59e0b, #ef4444)" }}
//             >
//               <TbRosetteDiscount size={32} />
//               <h6 className="mt-3 fw-semibold">Special Offers</h6>
//               <p className="small mb-0">Weekly discounts available</p>
//             </div>
//           </div>

//           <div className="col-md-3">
//             <div
//               className="p-4 rounded-4 h-100 text-white"
//               style={{ background: "linear-gradient(135deg, #10b981, #14b8a6)" }}
//             >
//               <MdOutlineSupportAgent size={32} />
//               <h6 className="mt-3 fw-semibold">24/7 Support</h6>
//               <p className="small mb-0">We are here to help you</p>
//             </div>
//           </div>

//         </div>
//       </div>

//       {/* Trending Products */}
//       <div className="container">
//         <div className="text-center mb-5">
//           <h2 className="fw-bold">Trending Products</h2>
//         </div>

//         <div className="row g-4">

//           {data.map((product) => {

//             const indianPrice = Math.round(product.price * 83)
//             const formattedPrice = new Intl.NumberFormat("en-IN").format(indianPrice)

//             return (
//               <div className="col-md-6 col-lg-4 col-xl-3" key={product.id}>
//                 <div className="card border-0 shadow-sm h-100 rounded-4 overflow-hidden">

//                   <div
//                     className="text-center p-3"
//                     style={{ background: "linear-gradient(to right, #f1f5f9, #ffffff)" }}
//                   >
//                     <img
//                       src={product.images[0]}
//                       className="img-fluid"
//                       alt={product.title}
//                       style={{ height: '200px', objectFit: 'contain' }}
//                     />
//                   </div>

//                   <div className="card-body d-flex flex-column">

//                     <p className="text-muted small mb-1">{product.category}</p>

//                     <h6 className="card-title fw-semibold">{product.title}</h6>

//                     <div className="mt-auto">

//                       <h5 className="text-success fw-bold">
//                         ₹ {formattedPrice}
//                       </h5>

//                       <p className="small text-muted mb-2">Rating: {product.rating} ⭐</p>

//                       <button className="btn btn-dark w-100 rounded-pill">
//                         Buy Now
//                       </button>

//                     </div>

//                   </div>
//                 </div>
//               </div>
//             )
//           })}

//         </div>
//       </div>
//     </>
//   )
// }








// import React, { useEffect, useState } from 'react'
// import { FaTruck, FaShoppingCart, FaTimes, FaPlus, FaMinus, FaTrash } from "react-icons/fa";
// import { RiMoneyDollarCircleLine } from "react-icons/ri";
// import { TbRosetteDiscount } from "react-icons/tb";
// import { MdOutlineSupportAgent } from "react-icons/md";

// export default function Home() {
//   const [data, setData] = useState([])
//   const [cart, setCart] = useState([])
//   const [isCartOpen, setIsCartOpen] = useState(false)
//   const [checkoutStep, setCheckoutStep] = useState('cart') // 'cart' | 'details' | 'confirmed'
//   const [form, setForm] = useState({ name: '', email: '', phone: '', address: '' })
//   const [formErrors, setFormErrors] = useState({})

//   useEffect(() => {
//     const fetchData = async () => {
//       const res = await fetch("https://dummyjson.com/products?limit=8")
//       const apiData = await res.json()
//       setData(apiData.products)
//     }
//     fetchData()
//   }, [])

//   // ── Cart helpers ──────────────────────────────────────────────────────────

//   const addToCart = (product) => {
//     setCart(prev => {
//       const existing = prev.find(item => item.id === product.id)
//       if (existing) {
//         return prev.map(item =>
//           item.id === product.id ? { ...item, qty: item.qty + 1 } : item
//         )
//       }
//       return [...prev, { ...product, qty: 1 }]
//     })
//     setIsCartOpen(true)
//     setCheckoutStep('cart')
//   }

//   const updateQty = (id, delta) => {
//     setCart(prev =>
//       prev
//         .map(item => item.id === id ? { ...item, qty: item.qty + delta } : item)
//         .filter(item => item.qty > 0)
//     )
//   }

//   const removeItem = (id) => setCart(prev => prev.filter(item => item.id !== id))

//   const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)

//   const cartTotal = cart.reduce((sum, item) => {
//     return sum + Math.round(item.price * 83) * item.qty
//   }, 0)

//   const formattedTotal = new Intl.NumberFormat("en-IN").format(cartTotal)

//   // ── Form validation ───────────────────────────────────────────────────────

//   const validate = () => {
//     const errors = {}
//     if (!form.name.trim()) errors.name = 'Name is required'
//     if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) errors.email = 'Valid email required'
//     if (!form.phone.trim() || !/^\d{10}$/.test(form.phone)) errors.phone = '10-digit phone required'
//     if (!form.address.trim()) errors.address = 'Address is required'
//     return errors
//   }

//   const handlePlaceOrder = () => {
//     const errors = validate()
//     if (Object.keys(errors).length > 0) {
//       setFormErrors(errors)
//       return
//     }
//     setCheckoutStep('confirmed')
//     setCart([])
//     setForm({ name: '', email: '', phone: '', address: '' })
//     setFormErrors({})
//   }

//   const closeCart = () => {
//     setIsCartOpen(false)
//     setCheckoutStep('cart')
//   }

//   // ── Render ────────────────────────────────────────────────────────────────

//   return (
//     <>
//       {/* ── Floating Cart Button ── */}
//       <button
//         onClick={() => { setIsCartOpen(true); setCheckoutStep('cart') }}
//         style={{
//           position: 'fixed', top: '20px', right: '20px', zIndex: 1100,
//           background: 'linear-gradient(135deg, #1e3a8a, #38bdf8)',
//           border: 'none', borderRadius: '50px', padding: '10px 18px',
//           color: 'white', fontWeight: '600', cursor: 'pointer',
//           boxShadow: '0 4px 15px rgba(0,0,0,0.25)', display: 'flex', alignItems: 'center', gap: '8px'
//         }}
//       >
//         <FaShoppingCart size={18} />
//         {cartCount > 0 && (
//           <span style={{
//             background: '#ef4444', borderRadius: '50%', width: '22px', height: '22px',
//             fontSize: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center'
//           }}>
//             {cartCount}
//           </span>
//         )}
//       </button>

//       {/* ── Cart / Checkout Drawer ── */}
//       {isCartOpen && (
//         <>
//           {/* Backdrop */}
//           <div
//             onClick={closeCart}
//             style={{
//               position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)',
//               zIndex: 1200, backdropFilter: 'blur(2px)'
//             }}
//           />

//           {/* Drawer */}
//           <div style={{
//             position: 'fixed', top: 0, right: 0, height: '100vh', width: '420px',
//             maxWidth: '100vw', background: '#fff', zIndex: 1300,
//             boxShadow: '-8px 0 40px rgba(0,0,0,0.18)', display: 'flex', flexDirection: 'column'
//           }}>

//             {/* Header */}
//             <div style={{
//               padding: '20px 24px', borderBottom: '1px solid #e5e7eb',
//               display: 'flex', justifyContent: 'space-between', alignItems: 'center',
//               background: 'linear-gradient(120deg, #0f172a, #1e3a8a)', color: 'white'
//             }}>
//               <h5 style={{ margin: 0, fontWeight: 700 }}>
//                 {checkoutStep === 'cart' && '🛒 Your Cart'}
//                 {checkoutStep === 'details' && '📋 Delivery Details'}
//                 {checkoutStep === 'confirmed' && '✅ Order Placed!'}
//               </h5>
//               <button onClick={closeCart} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>
//                 <FaTimes size={20} />
//               </button>
//             </div>

//             {/* ── Step: Cart ── */}
//             {checkoutStep === 'cart' && (
//               <>
//                 <div style={{ flex: 1, overflowY: 'auto', padding: '16px 24px' }}>
//                   {cart.length === 0 ? (
//                     <div style={{ textAlign: 'center', marginTop: '60px', color: '#9ca3af' }}>
//                       <FaShoppingCart size={48} style={{ marginBottom: '12px' }} />
//                       <p style={{ fontSize: '16px' }}>Your cart is empty</p>
//                     </div>
//                   ) : (
//                     cart.map(item => {
//                       const price = Math.round(item.price * 83)
//                       return (
//                         <div key={item.id} style={{
//                           display: 'flex', gap: '12px', marginBottom: '16px',
//                           padding: '12px', borderRadius: '12px', background: '#f9fafb',
//                           border: '1px solid #e5e7eb'
//                         }}>
//                           <img
//                             src={item.images[0]} alt={item.title}
//                             style={{ width: '64px', height: '64px', objectFit: 'contain', borderRadius: '8px', background: '#fff' }}
//                           />
//                           <div style={{ flex: 1, minWidth: 0 }}>
//                             <p style={{ margin: '0 0 4px', fontWeight: 600, fontSize: '14px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
//                               {item.title}
//                             </p>
//                             <p style={{ margin: '0 0 8px', color: '#16a34a', fontWeight: 700, fontSize: '15px' }}>
//                               ₹ {new Intl.NumberFormat("en-IN").format(price)}
//                             </p>
//                             <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
//                               <button onClick={() => updateQty(item.id, -1)} style={qtyBtn}>
//                                 <FaMinus size={10} />
//                               </button>
//                               <span style={{ fontWeight: 600, minWidth: '20px', textAlign: 'center' }}>{item.qty}</span>
//                               <button onClick={() => updateQty(item.id, 1)} style={qtyBtn}>
//                                 <FaPlus size={10} />
//                               </button>
//                               <button onClick={() => removeItem(item.id)} style={{ ...qtyBtn, marginLeft: 'auto', background: '#fee2e2', color: '#ef4444' }}>
//                                 <FaTrash size={10} />
//                               </button>
//                             </div>
//                           </div>
//                         </div>
//                       )
//                     })
//                   )}
//                 </div>

//                 {cart.length > 0 && (
//                   <div style={{ padding: '16px 24px', borderTop: '1px solid #e5e7eb' }}>
//                     <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
//                       <span style={{ fontWeight: 600, fontSize: '16px' }}>Total</span>
//                       <span style={{ fontWeight: 700, fontSize: '18px', color: '#16a34a' }}>₹ {formattedTotal}</span>
//                     </div>
//                     <button onClick={() => setCheckoutStep('details')} style={primaryBtn}>
//                       Proceed to Checkout →
//                     </button>
//                   </div>
//                 )}
//               </>
//             )}

//             {/* ── Step: Delivery Details ── */}
//             {checkoutStep === 'details' && (
//               <>
//                 <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px' }}>
//                   {/* Order Summary */}
//                   <div style={{ background: '#f0fdf4', borderRadius: '12px', padding: '14px', marginBottom: '20px', border: '1px solid #bbf7d0' }}>
//                     <p style={{ margin: '0 0 6px', fontWeight: 600, color: '#15803d' }}>Order Summary</p>
//                     {cart.map(item => (
//                       <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#374151', marginBottom: '2px' }}>
//                         <span>{item.title.slice(0, 28)}… × {item.qty}</span>
//                         <span>₹ {new Intl.NumberFormat("en-IN").format(Math.round(item.price * 83) * item.qty)}</span>
//                       </div>
//                     ))}
//                     <div style={{ borderTop: '1px dashed #86efac', marginTop: '8px', paddingTop: '8px', display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
//                       <span>Total</span>
//                       <span style={{ color: '#16a34a' }}>₹ {formattedTotal}</span>
//                     </div>
//                   </div>

//                   {/* Form Fields */}
//                   {[
//                     { key: 'name', label: 'Full Name', placeholder: 'Ravi Kumar', type: 'text' },
//                     { key: 'email', label: 'Email', placeholder: 'ravi@example.com', type: 'email' },
//                     { key: 'phone', label: 'Phone Number', placeholder: '9876543210', type: 'tel' },
//                     { key: 'address', label: 'Delivery Address', placeholder: '123, MG Road, Mumbai - 400001', type: 'text' },
//                   ].map(field => (
//                     <div key={field.key} style={{ marginBottom: '14px' }}>
//                       <label style={{ display: 'block', fontWeight: 600, fontSize: '13px', marginBottom: '4px', color: '#374151' }}>
//                         {field.label}
//                       </label>
//                       <input
//                         type={field.type}
//                         placeholder={field.placeholder}
//                         value={form[field.key]}
//                         onChange={e => setForm({ ...form, [field.key]: e.target.value })}
//                         style={{
//                           width: '100%', padding: '10px 14px', borderRadius: '10px',
//                           border: formErrors[field.key] ? '1.5px solid #ef4444' : '1.5px solid #d1d5db',
//                           fontSize: '14px', outline: 'none', boxSizing: 'border-box'
//                         }}
//                       />
//                       {formErrors[field.key] && (
//                         <p style={{ color: '#ef4444', fontSize: '12px', margin: '4px 0 0' }}>{formErrors[field.key]}</p>
//                       )}
//                     </div>
//                   ))}
//                 </div>

//                 <div style={{ padding: '16px 24px', borderTop: '1px solid #e5e7eb', display: 'flex', gap: '10px' }}>
//                   <button onClick={() => setCheckoutStep('cart')} style={secondaryBtn}>← Back</button>
//                   <button onClick={handlePlaceOrder} style={{ ...primaryBtn, flex: 1 }}>
//                     Place Order 🎉
//                   </button>
//                 </div>
//               </>
//             )}

//             {/* ── Step: Confirmed ── */}
//             {checkoutStep === 'confirmed' && (
//               <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '32px', textAlign: 'center' }}>
//                 <div style={{ fontSize: '72px', marginBottom: '16px' }}>🎉</div>
//                 <h4 style={{ fontWeight: 700, color: '#15803d', marginBottom: '8px' }}>Order Confirmed!</h4>
//                 <p style={{ color: '#6b7280', marginBottom: '24px' }}>
//                   Thank you, {form.name || 'valued customer'}! Your order has been placed and will be delivered soon.
//                 </p>
//                 <button onClick={closeCart} style={primaryBtn}>Continue Shopping</button>
//               </div>
//             )}
//           </div>
//         </>
//       )}

//       {/* ── Hero Section ── */}
//       <div
//         className='container-fluid py-5'
//         style={{ background: "linear-gradient(120deg, #0f172a, #1e3a8a, #38bdf8)", color: "white" }}
//       >
//         <div className="container">
//           <div className="row align-items-center">
//             <div className="col-lg-6">
//               <span className="badge bg-light text-dark mb-3 px-3 py-2">New Collection 2025</span>
//               <h1 className="fw-bold mb-3" style={{ fontSize: "42px" }}>
//                 Modern Laptop <br /> Collection
//               </h1>
//               <p className="mb-4" style={{ color: "#e5e7eb" }}>
//                 Discover premium laptops with powerful performance, stylish design and best prices in India.
//               </p>
//               <button className="btn btn-light px-4 py-2 rounded-pill shadow">
//                 Shop Now
//               </button>
//             </div>
//             <div className="col-lg-6 text-center">
//               <img
//                 src="https://shopify-xrh7.onrender.com/hero.png"
//                 className='img-fluid' alt="Laptop Banner"
//                 style={{ maxHeight: "380px" }}
//               />
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* ── Feature Cards ── */}
//       <div className="container my-5">
//         <div className="row text-center g-4">
//           {[
//             { icon: <FaTruck size={32} />, title: 'Free Delivery', desc: 'Fast delivery across India', bg: 'linear-gradient(135deg, #6366f1, #8b5cf6)' },
//             { icon: <RiMoneyDollarCircleLine size={32} />, title: 'Best Price', desc: 'Affordable and premium quality', bg: 'linear-gradient(135deg, #0ea5e9, #22c55e)' },
//             { icon: <TbRosetteDiscount size={32} />, title: 'Special Offers', desc: 'Weekly discounts available', bg: 'linear-gradient(135deg, #f59e0b, #ef4444)' },
//             { icon: <MdOutlineSupportAgent size={32} />, title: '24/7 Support', desc: 'We are here to help you', bg: 'linear-gradient(135deg, #10b981, #14b8a6)' },
//           ].map(({ icon, title, desc, bg }) => (
//             <div className="col-md-3" key={title}>
//               <div className="p-4 rounded-4 h-100 text-white" style={{ background: bg }}>
//                 {icon}
//                 <h6 className="mt-3 fw-semibold">{title}</h6>
//                 <p className="small mb-0">{desc}</p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* ── Trending Products ── */}
//       <div className="container mb-5">
//         <div className="text-center mb-5">
//           <h2 className="fw-bold">Trending Products</h2>
//         </div>

//         <div className="row g-4">
//           {data.map((product) => {
//             const indianPrice = Math.round(product.price * 83)
//             const formattedPrice = new Intl.NumberFormat("en-IN").format(indianPrice)
//             const inCart = cart.find(item => item.id === product.id)

//             return (
//               <div className="col-md-6 col-lg-4 col-xl-3" key={product.id}>
//                 <div className="card border-0 shadow-sm h-100 rounded-4 overflow-hidden">
//                   <div className="text-center p-3" style={{ background: "linear-gradient(to right, #f1f5f9, #ffffff)" }}>
//                     <img
//                       src={product.images[0]} className="img-fluid" alt={product.title}
//                       style={{ height: '200px', objectFit: 'contain' }}
//                     />
//                   </div>
//                   <div className="card-body d-flex flex-column">
//                     <p className="text-muted small mb-1">{product.category}</p>
//                     <h6 className="card-title fw-semibold">{product.title}</h6>
//                     <div className="mt-auto">
//                       <h5 className="text-success fw-bold">₹ {formattedPrice}</h5>
//                       <p className="small text-muted mb-2">Rating: {product.rating} ⭐</p>

//                       <button
//                         className="btn w-100 rounded-pill"
//                         onClick={() => addToCart(product)}
//                         style={{
//                           background: inCart
//                             ? 'linear-gradient(135deg, #16a34a, #15803d)'
//                             : 'linear-gradient(135deg, #0f172a, #1e3a8a)',
//                           color: 'white', border: 'none', fontWeight: 600,
//                           transition: 'all 0.2s'
//                         }}
//                       >
//                         {inCart ? `In Cart (${inCart.qty}) ✓` : 'Buy Now'}
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             )
//           })}
//         </div>
//       </div>
//     </>
//   )
// }

// // ── Shared button styles ──────────────────────────────────────────────────────

// const primaryBtn = {
//   width: '100%', padding: '12px', borderRadius: '12px', border: 'none',
//   background: 'linear-gradient(135deg, #1e3a8a, #38bdf8)', color: 'white',
//   fontWeight: 700, fontSize: '15px', cursor: 'pointer'
// }

// const secondaryBtn = {
//   padding: '12px 20px', borderRadius: '12px', border: '1.5px solid #d1d5db',
//   background: '#fff', color: '#374151', fontWeight: 600, fontSize: '14px', cursor: 'pointer'
// }

// const qtyBtn = {
//   width: '28px', height: '28px', borderRadius: '8px', border: 'none',
//   background: '#e5e7eb', color: '#374151', cursor: 'pointer',
//   display: 'flex', alignItems: 'center', justifyContent: 'center'
// }











// import React, { useEffect, useState } from 'react'
// import { FaTruck, FaShoppingCart, FaTimes, FaPlus, FaMinus, FaTrash, FaCar, FaGasPump, FaTachometerAlt, FaCog } from "react-icons/fa";
// import { RiMoneyDollarCircleLine } from "react-icons/ri";
// import { TbRosetteDiscount } from "react-icons/tb";
// import { MdOutlineSupportAgent } from "react-icons/md";

// // ── Vehicle Data ──────────────────────────────────────────────────────────────

// const vehicles = [
//   {
//     id: 'v1',
//     name: 'Maruti Suzuki Swift',
//     category: 'Hatchback',
//     image: 'https://www.marutisuzuki.com/content/dam/suzuki/india/models/swift/swift-neo/red-swift.png',
//     price: 699000,
//     originalPrice: 799000,
//     discount: '13% OFF',
//     badge: 'Best Seller',
//     badgeColor: '#16a34a',
//     fuel: 'Petrol / CNG',
//     mileage: '22.38 km/l',
//     engine: '1197 cc',
//     topSpeed: '165 km/h',
//     description: 'India\'s most loved hatchback with sporty design, powerful K-series engine, and outstanding fuel efficiency.',
//     offer: '₹25,000 cashback + Free insurance for 1 year',
//     colors: ['#cc0000', '#fff', '#1e3a8a', '#222'],
//   },
//   {
//     id: 'v2',
//     name: 'Hyundai Creta',
//     category: 'SUV',
//     image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/106815/creta-exterior-right-front-three-quarter-2.jpeg?isig=0&q=80',
//     price: 1099000,
//     originalPrice: 1250000,
//     discount: '12% OFF',
//     badge: 'Trending',
//     badgeColor: '#7c3aed',
//     fuel: 'Petrol / Diesel',
//     mileage: '16.8 km/l',
//     engine: '1497 cc',
//     topSpeed: '175 km/h',
//     description: 'Dominate the roads with the feature-packed Creta. Panoramic sunroof, ADAS, and a premium 10.25" touchscreen.',
//     offer: '₹50,000 exchange bonus + 3 free services',
//     colors: ['#b45309', '#1e3a8a', '#374151', '#fff'],
//   },
//   {
//     id: 'v3',
//     name: 'Tata Nexon EV',
//     category: 'Electric SUV',
//     image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/166869/nexon-ev-exterior-right-front-three-quarter-6.jpeg?isig=0&q=80',
//     price: 1399000,
//     originalPrice: 1549000,
//     discount: '10% OFF',
//     badge: 'Eco Choice',
//     badgeColor: '#059669',
//     fuel: 'Electric',
//     mileage: '465 km range',
//     engine: '30.2 kWh Battery',
//     topSpeed: '150 km/h',
//     description: 'Go green without compromise. 465 km real-world range, fast charging, and 7-year battery warranty.',
//     offer: 'Govt. FAME-II subsidy + Free home charger worth ₹18,000',
//     colors: ['#1d4ed8', '#374151', '#991b1b', '#065f46'],
//   },
//   {
//     id: 'v4',
//     name: 'Royal Enfield Bullet 350',
//     category: 'Cruiser Bike',
//     image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/155843/bullet-350-right-side-view.jpeg?isig=0&q=80',
//     price: 175000,
//     originalPrice: 195000,
//     discount: '10% OFF',
//     badge: 'Iconic',
//     badgeColor: '#92400e',
//     fuel: 'Petrol',
//     mileage: '36 km/l',
//     engine: '349 cc',
//     topSpeed: '120 km/h',
//     description: 'The legend rides on. Classic thump, new-gen fuel injection, and timeless style that defines Indian motorcycling.',
//     offer: '₹10,000 accessories voucher + 5-year warranty',
//     colors: ['#1c1c1c', '#7c2d12', '#064e3b', '#374151'],
//   },
//   {
//     id: 'v5',
//     name: 'Honda City',
//     category: 'Sedan',
//     image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/134287/city-exterior-right-front-three-quarter-5.jpeg?isig=0&q=80',
//     price: 1199000,
//     originalPrice: 1349000,
//     discount: '11% OFF',
//     badge: 'Premium Pick',
//     badgeColor: '#1e3a8a',
//     fuel: 'Petrol / Hybrid',
//     mileage: '24.1 km/l',
//     engine: '1498 cc',
//     topSpeed: '180 km/h',
//     description: 'Refined, elegant, and powerful. Honda City\'s e:HEV hybrid delivers unmatched efficiency in the sedan segment.',
//     offer: 'No-cost EMI for 12 months + ₹30,000 loyalty bonus',
//     colors: ['#fff', '#cc0000', '#374151', '#1e3a8a'],
//   },
//   {
//     id: 'v6',
//     name: 'Mahindra Thar Roxx',
//     category: '4x4 SUV',
//     image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/156793/thar-roxx-exterior-right-front-three-quarter-3.jpeg?isig=0&q=80',
//     price: 1499000,
//     originalPrice: 1650000,
//     discount: '9% OFF',
//     badge: 'Off-Road King',
//     badgeColor: '#dc2626',
//     fuel: 'Petrol / Diesel',
//     mileage: '15.2 km/l',
//     engine: '2184 cc',
//     topSpeed: '160 km/h',
//     description: 'Built for adventure. 4-door Thar Roxx with 4XPLOR 4WD, electronic diff-lock, and rugged go-anywhere capability.',
//     offer: '₹75,000 adventure package + 3 years road-side assistance',
//     colors: ['#7c2d12', '#374151', '#1c1c1c', '#1d4ed8'],
//   },
// ]

// // ── Shared button styles ──────────────────────────────────────────────────────

// const primaryBtn = {
//   width: '100%', padding: '12px', borderRadius: '12px', border: 'none',
//   background: 'linear-gradient(135deg, #1e3a8a, #38bdf8)', color: 'white',
//   fontWeight: 700, fontSize: '15px', cursor: 'pointer'
// }

// const secondaryBtn = {
//   padding: '12px 20px', borderRadius: '12px', border: '1.5px solid #d1d5db',
//   background: '#fff', color: '#374151', fontWeight: 600, fontSize: '14px', cursor: 'pointer'
// }

// const qtyBtn = {
//   width: '28px', height: '28px', borderRadius: '8px', border: 'none',
//   background: '#e5e7eb', color: '#374151', cursor: 'pointer',
//   display: 'flex', alignItems: 'center', justifyContent: 'center'
// }

// // ── Main Component ────────────────────────────────────────────────────────────

// export default function Home() {
//   const [data, setData] = useState([])
//   const [cart, setCart] = useState([])
//   const [isCartOpen, setIsCartOpen] = useState(false)
//   const [checkoutStep, setCheckoutStep] = useState('cart')
//   const [form, setForm] = useState({ name: '', email: '', phone: '', address: '' })
//   const [formErrors, setFormErrors] = useState({})
//   const [selectedVehicle, setSelectedVehicle] = useState(null)

//   useEffect(() => {
//     const fetchData = async () => {
//       const res = await fetch("https://dummyjson.com/products?limit=8")
//       const apiData = await res.json()
//       setData(apiData.products)
//     }
//     fetchData()
//   }, [])

//   // ── Cart helpers ──────────────────────────────────────────────────────────

//   const addToCart = (product) => {
//     setCart(prev => {
//       const existing = prev.find(item => item.id === product.id)
//       if (existing) {
//         return prev.map(item =>
//           item.id === product.id ? { ...item, qty: item.qty + 1 } : item
//         )
//       }
//       return [...prev, { ...product, qty: 1 }]
//     })
//     setIsCartOpen(true)
//     setCheckoutStep('cart')
//   }

//   const updateQty = (id, delta) => {
//     setCart(prev =>
//       prev
//         .map(item => item.id === id ? { ...item, qty: item.qty + delta } : item)
//         .filter(item => item.qty > 0)
//     )
//   }

//   const removeItem = (id) => setCart(prev => prev.filter(item => item.id !== id))

//   const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)

//   const cartTotal = cart.reduce((sum, item) => {
//     return sum + Math.round(item.price * 83) * item.qty
//   }, 0)

//   const formattedTotal = new Intl.NumberFormat("en-IN").format(cartTotal)

//   // ── Form validation ───────────────────────────────────────────────────────

//   const validate = () => {
//     const errors = {}
//     if (!form.name.trim()) errors.name = 'Name is required'
//     if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) errors.email = 'Valid email required'
//     if (!form.phone.trim() || !/^\d{10}$/.test(form.phone)) errors.phone = '10-digit phone required'
//     if (!form.address.trim()) errors.address = 'Address is required'
//     return errors
//   }

//   const handlePlaceOrder = () => {
//     const errors = validate()
//     if (Object.keys(errors).length > 0) {
//       setFormErrors(errors)
//       return
//     }
//     setCheckoutStep('confirmed')
//     setCart([])
//     setForm({ name: '', email: '', phone: '', address: '' })
//     setFormErrors({})
//   }

//   const closeCart = () => {
//     setIsCartOpen(false)
//     setCheckoutStep('cart')
//   }

//   // ── Render ────────────────────────────────────────────────────────────────

//   return (
//     <>
//       {/* ── Floating Cart Button ── */}
//       <button
//         onClick={() => { setIsCartOpen(true); setCheckoutStep('cart') }}
//         style={{
//           position: 'fixed', top: '20px', right: '20px', zIndex: 1100,
//           background: 'linear-gradient(135deg, #1e3a8a, #38bdf8)',
//           border: 'none', borderRadius: '50px', padding: '10px 18px',
//           color: 'white', fontWeight: '600', cursor: 'pointer',
//           boxShadow: '0 4px 15px rgba(0,0,0,0.25)', display: 'flex', alignItems: 'center', gap: '8px'
//         }}
//       >
//         <FaShoppingCart size={18} />
//         {cartCount > 0 && (
//           <span style={{
//             background: '#ef4444', borderRadius: '50%', width: '22px', height: '22px',
//             fontSize: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center'
//           }}>
//             {cartCount}
//           </span>
//         )}
//       </button>

//       {/* ── Cart / Checkout Drawer ── */}
//       {isCartOpen && (
//         <>
//           <div
//             onClick={closeCart}
//             style={{
//               position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)',
//               zIndex: 1200, backdropFilter: 'blur(2px)'
//             }}
//           />
//           <div style={{
//             position: 'fixed', top: 0, right: 0, height: '100vh', width: '420px',
//             maxWidth: '100vw', background: '#fff', zIndex: 1300,
//             boxShadow: '-8px 0 40px rgba(0,0,0,0.18)', display: 'flex', flexDirection: 'column'
//           }}>
//             <div style={{
//               padding: '20px 24px', borderBottom: '1px solid #e5e7eb',
//               display: 'flex', justifyContent: 'space-between', alignItems: 'center',
//               background: 'linear-gradient(120deg, #0f172a, #1e3a8a)', color: 'white'
//             }}>
//               <h5 style={{ margin: 0, fontWeight: 700 }}>
//                 {checkoutStep === 'cart' && '🛒 Your Cart'}
//                 {checkoutStep === 'details' && '📋 Delivery Details'}
//                 {checkoutStep === 'confirmed' && '✅ Order Placed!'}
//               </h5>
//               <button onClick={closeCart} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>
//                 <FaTimes size={20} />
//               </button>
//             </div>

//             {checkoutStep === 'cart' && (
//               <>
//                 <div style={{ flex: 1, overflowY: 'auto', padding: '16px 24px' }}>
//                   {cart.length === 0 ? (
//                     <div style={{ textAlign: 'center', marginTop: '60px', color: '#9ca3af' }}>
//                       <FaShoppingCart size={48} style={{ marginBottom: '12px' }} />
//                       <p style={{ fontSize: '16px' }}>Your cart is empty</p>
//                     </div>
//                   ) : (
//                     cart.map(item => {
//                       const price = Math.round(item.price * 83)
//                       return (
//                         <div key={item.id} style={{
//                           display: 'flex', gap: '12px', marginBottom: '16px',
//                           padding: '12px', borderRadius: '12px', background: '#f9fafb',
//                           border: '1px solid #e5e7eb'
//                         }}>
//                           <img
//                             src={item.images[0]} alt={item.title}
//                             style={{ width: '64px', height: '64px', objectFit: 'contain', borderRadius: '8px', background: '#fff' }}
//                           />
//                           <div style={{ flex: 1, minWidth: 0 }}>
//                             <p style={{ margin: '0 0 4px', fontWeight: 600, fontSize: '14px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
//                               {item.title}
//                             </p>
//                             <p style={{ margin: '0 0 8px', color: '#16a34a', fontWeight: 700, fontSize: '15px' }}>
//                               ₹ {new Intl.NumberFormat("en-IN").format(price)}
//                             </p>
//                             <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
//                               <button onClick={() => updateQty(item.id, -1)} style={qtyBtn}><FaMinus size={10} /></button>
//                               <span style={{ fontWeight: 600, minWidth: '20px', textAlign: 'center' }}>{item.qty}</span>
//                               <button onClick={() => updateQty(item.id, 1)} style={qtyBtn}><FaPlus size={10} /></button>
//                               <button onClick={() => removeItem(item.id)} style={{ ...qtyBtn, marginLeft: 'auto', background: '#fee2e2', color: '#ef4444' }}>
//                                 <FaTrash size={10} />
//                               </button>
//                             </div>
//                           </div>
//                         </div>
//                       )
//                     })
//                   )}
//                 </div>
//                 {cart.length > 0 && (
//                   <div style={{ padding: '16px 24px', borderTop: '1px solid #e5e7eb' }}>
//                     <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
//                       <span style={{ fontWeight: 600, fontSize: '16px' }}>Total</span>
//                       <span style={{ fontWeight: 700, fontSize: '18px', color: '#16a34a' }}>₹ {formattedTotal}</span>
//                     </div>
//                     <button onClick={() => setCheckoutStep('details')} style={primaryBtn}>
//                       Proceed to Checkout →
//                     </button>
//                   </div>
//                 )}
//               </>
//             )}

//             {checkoutStep === 'details' && (
//               <>
//                 <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px' }}>
//                   <div style={{ background: '#f0fdf4', borderRadius: '12px', padding: '14px', marginBottom: '20px', border: '1px solid #bbf7d0' }}>
//                     <p style={{ margin: '0 0 6px', fontWeight: 600, color: '#15803d' }}>Order Summary</p>
//                     {cart.map(item => (
//                       <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#374151', marginBottom: '2px' }}>
//                         <span>{item.title.slice(0, 28)}… × {item.qty}</span>
//                         <span>₹ {new Intl.NumberFormat("en-IN").format(Math.round(item.price * 83) * item.qty)}</span>
//                       </div>
//                     ))}
//                     <div style={{ borderTop: '1px dashed #86efac', marginTop: '8px', paddingTop: '8px', display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
//                       <span>Total</span>
//                       <span style={{ color: '#16a34a' }}>₹ {formattedTotal}</span>
//                     </div>
//                   </div>
//                   {[
//                     { key: 'name', label: 'Full Name', placeholder: 'Ravi Kumar', type: 'text' },
//                     { key: 'email', label: 'Email', placeholder: 'ravi@example.com', type: 'email' },
//                     { key: 'phone', label: 'Phone Number', placeholder: '9876543210', type: 'tel' },
//                     { key: 'address', label: 'Delivery Address', placeholder: '123, MG Road, Mumbai - 400001', type: 'text' },
//                   ].map(field => (
//                     <div key={field.key} style={{ marginBottom: '14px' }}>
//                       <label style={{ display: 'block', fontWeight: 600, fontSize: '13px', marginBottom: '4px', color: '#374151' }}>
//                         {field.label}
//                       </label>
//                       <input
//                         type={field.type}
//                         placeholder={field.placeholder}
//                         value={form[field.key]}
//                         onChange={e => setForm({ ...form, [field.key]: e.target.value })}
//                         style={{
//                           width: '100%', padding: '10px 14px', borderRadius: '10px',
//                           border: formErrors[field.key] ? '1.5px solid #ef4444' : '1.5px solid #d1d5db',
//                           fontSize: '14px', outline: 'none', boxSizing: 'border-box'
//                         }}
//                       />
//                       {formErrors[field.key] && (
//                         <p style={{ color: '#ef4444', fontSize: '12px', margin: '4px 0 0' }}>{formErrors[field.key]}</p>
//                       )}
//                     </div>
//                   ))}
//                 </div>
//                 <div style={{ padding: '16px 24px', borderTop: '1px solid #e5e7eb', display: 'flex', gap: '10px' }}>
//                   <button onClick={() => setCheckoutStep('cart')} style={secondaryBtn}>← Back</button>
//                   <button onClick={handlePlaceOrder} style={{ ...primaryBtn, flex: 1 }}>Place Order 🎉</button>
//                 </div>
//               </>
//             )}

//             {checkoutStep === 'confirmed' && (
//               <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '32px', textAlign: 'center' }}>
//                 <div style={{ fontSize: '72px', marginBottom: '16px' }}>🎉</div>
//                 <h4 style={{ fontWeight: 700, color: '#15803d', marginBottom: '8px' }}>Order Confirmed!</h4>
//                 <p style={{ color: '#6b7280', marginBottom: '24px' }}>
//                   Thank you, {form.name || 'valued customer'}! Your order has been placed and will be delivered soon.
//                 </p>
//                 <button onClick={closeCart} style={primaryBtn}>Continue Shopping</button>
//               </div>
//             )}
//           </div>
//         </>
//       )}

//       {/* ── Vehicle Detail Modal ── */}
//       {selectedVehicle && (
//         <>
//           <div
//             onClick={() => setSelectedVehicle(null)}
//             style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 2000, backdropFilter: 'blur(3px)' }}
//           />
//           <div style={{
//             position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
//             width: '680px', maxWidth: '95vw', maxHeight: '90vh', overflowY: 'auto',
//             background: '#fff', borderRadius: '20px', zIndex: 2100,
//             boxShadow: '0 25px 60px rgba(0,0,0,0.3)'
//           }}>
//             {/* Modal Header */}
//             <div style={{ position: 'relative', background: 'linear-gradient(120deg, #0f172a, #1e3a8a)', borderRadius: '20px 20px 0 0', padding: '24px' }}>
//               <button
//                 onClick={() => setSelectedVehicle(null)}
//                 style={{ position: 'absolute', top: '16px', right: '16px', background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: '50%', width: '36px', height: '36px', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
//               >
//                 <FaTimes size={16} />
//               </button>
//               <span style={{ background: selectedVehicle.badgeColor, color: 'white', fontSize: '11px', fontWeight: 700, padding: '4px 12px', borderRadius: '20px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
//                 {selectedVehicle.badge}
//               </span>
//               <h3 style={{ color: 'white', margin: '10px 0 4px', fontWeight: 700, fontSize: '24px' }}>{selectedVehicle.name}</h3>
//               <p style={{ color: '#93c5fd', margin: 0 }}>{selectedVehicle.category}</p>
//             </div>

//             {/* Modal Body */}
//             <div style={{ padding: '24px' }}>
//               {/* Image */}
//               <div style={{ background: '#f1f5f9', borderRadius: '16px', padding: '20px', textAlign: 'center', marginBottom: '20px' }}>
//                 <img
//                   src={selectedVehicle.image} alt={selectedVehicle.name}
//                   style={{ maxHeight: '220px', maxWidth: '100%', objectFit: 'contain' }}
//                   onError={e => { e.target.src = 'https://via.placeholder.com/400x220?text=Vehicle+Image'; }}
//                 />
//               </div>

//               {/* Price & Offer */}
//               <div style={{ background: 'linear-gradient(135deg, #f0fdf4, #ecfdf5)', border: '1px solid #bbf7d0', borderRadius: '14px', padding: '16px', marginBottom: '20px' }}>
//                 <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', flexWrap: 'wrap', marginBottom: '8px' }}>
//                   <span style={{ fontSize: '28px', fontWeight: 800, color: '#15803d' }}>
//                     ₹ {new Intl.NumberFormat("en-IN").format(selectedVehicle.price)}
//                   </span>
//                   <span style={{ fontSize: '16px', color: '#9ca3af', textDecoration: 'line-through' }}>
//                     ₹ {new Intl.NumberFormat("en-IN").format(selectedVehicle.originalPrice)}
//                   </span>
//                   <span style={{ background: '#dc2626', color: 'white', fontSize: '13px', fontWeight: 700, padding: '3px 10px', borderRadius: '8px' }}>
//                     {selectedVehicle.discount}
//                   </span>
//                 </div>
//                 <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
//                   <span style={{ fontSize: '18px' }}>🎁</span>
//                   <p style={{ margin: 0, color: '#166534', fontWeight: 600, fontSize: '14px' }}>
//                     Special Offer: {selectedVehicle.offer}
//                   </p>
//                 </div>
//               </div>

//               {/* Description */}
//               <p style={{ color: '#4b5563', lineHeight: '1.7', marginBottom: '20px', fontSize: '15px' }}>
//                 {selectedVehicle.description}
//               </p>

//               {/* Specs Grid */}
//               <h6 style={{ fontWeight: 700, color: '#111827', marginBottom: '12px', fontSize: '15px' }}>Key Specifications</h6>
//               <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '24px' }}>
//                 {[
//                   { icon: <FaGasPump />, label: 'Fuel Type', value: selectedVehicle.fuel },
//                   { icon: <FaTachometerAlt />, label: 'Mileage', value: selectedVehicle.mileage },
//                   { icon: <FaCog />, label: 'Engine', value: selectedVehicle.engine },
//                   { icon: <FaCar />, label: 'Top Speed', value: selectedVehicle.topSpeed },
//                 ].map(({ icon, label, value }) => (
//                   <div key={label} style={{ background: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: '12px', padding: '14px', display: 'flex', gap: '12px', alignItems: 'center' }}>
//                     <span style={{ color: '#1e3a8a', fontSize: '20px' }}>{icon}</span>
//                     <div>
//                       <p style={{ margin: 0, fontSize: '11px', color: '#9ca3af', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{label}</p>
//                       <p style={{ margin: 0, fontWeight: 700, fontSize: '14px', color: '#111827' }}>{value}</p>
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               {/* Color Options */}
//               <h6 style={{ fontWeight: 700, color: '#111827', marginBottom: '10px', fontSize: '15px' }}>Available Colors</h6>
//               <div style={{ display: 'flex', gap: '10px', marginBottom: '24px' }}>
//                 {selectedVehicle.colors.map((color, i) => (
//                   <div key={i} style={{
//                     width: '32px', height: '32px', borderRadius: '50%', background: color,
//                     border: color === '#fff' ? '2px solid #d1d5db' : '2px solid transparent',
//                     boxShadow: '0 2px 6px rgba(0,0,0,0.2)', cursor: 'pointer'
//                   }} />
//                 ))}
//               </div>

//               {/* CTA Buttons */}
//               <div style={{ display: 'flex', gap: '12px' }}>
//                 <button
//                   onClick={() => setSelectedVehicle(null)}
//                   style={{ ...secondaryBtn, flex: 1 }}
//                 >
//                   ← Back
//                 </button>
//                 <button style={{ ...primaryBtn, flex: 2 }}>
//                   🚗 Book Test Drive
//                 </button>
//                 <button style={{
//                   flex: 2, padding: '12px', borderRadius: '12px', border: 'none',
//                   background: 'linear-gradient(135deg, #16a34a, #15803d)', color: 'white',
//                   fontWeight: 700, fontSize: '15px', cursor: 'pointer'
//                 }}>
//                   💰 Get Best Price
//                 </button>
//               </div>
//             </div>
//           </div>
//         </>
//       )}

//       {/* ── Hero Section ── */}
//       <div
//         className='container-fluid py-5'
//         style={{ background: "linear-gradient(120deg, #0f172a, #1e3a8a, #38bdf8)", color: "white" }}
//       >
//         <div className="container">
//           <div className="row align-items-center">
//             <div className="col-lg-6">
//               <span className="badge bg-light text-dark mb-3 px-3 py-2">New Collection 2025</span>
//               <h1 className="fw-bold mb-3" style={{ fontSize: "42px" }}>
//                 Modern Laptop <br /> Collection
//               </h1>
//               <p className="mb-4" style={{ color: "#e5e7eb" }}>
//                 Discover premium laptops with powerful performance, stylish design and best prices in India.
//               </p>
//               <button className="btn btn-light px-4 py-2 rounded-pill shadow">
//                 Shop Now
//               </button>
//             </div>
//             <div className="col-lg-6 text-center">
//               <img
//                 src="https://shopify-xrh7.onrender.com/hero.png"
//                 className='img-fluid' alt="Laptop Banner"
//                 style={{ maxHeight: "380px" }}
//               />
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* ── Feature Cards ── */}
//       <div className="container my-5">
//         <div className="row text-center g-4">
//           {[
//             { icon: <FaTruck size={32} />, title: 'Free Delivery', desc: 'Fast delivery across India', bg: 'linear-gradient(135deg, #6366f1, #8b5cf6)' },
//             { icon: <RiMoneyDollarCircleLine size={32} />, title: 'Best Price', desc: 'Affordable and premium quality', bg: 'linear-gradient(135deg, #0ea5e9, #22c55e)' },
//             { icon: <TbRosetteDiscount size={32} />, title: 'Special Offers', desc: 'Weekly discounts available', bg: 'linear-gradient(135deg, #f59e0b, #ef4444)' },
//             { icon: <MdOutlineSupportAgent size={32} />, title: '24/7 Support', desc: 'We are here to help you', bg: 'linear-gradient(135deg, #10b981, #14b8a6)' },
//           ].map(({ icon, title, desc, bg }) => (
//             <div className="col-md-3" key={title}>
//               <div className="p-4 rounded-4 h-100 text-white" style={{ background: bg }}>
//                 {icon}
//                 <h6 className="mt-3 fw-semibold">{title}</h6>
//                 <p className="small mb-0">{desc}</p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* ── Vehicle Showcase Section ── */}
//       <div style={{ background: 'linear-gradient(180deg, #f8fafc, #f1f5f9)', padding: '60px 0' }}>
//         <div className="container">
//           {/* Section Header */}
//           <div className="text-center mb-5">
//             <span style={{
//               background: 'linear-gradient(135deg, #1e3a8a, #38bdf8)', color: 'white',
//               fontSize: '12px', fontWeight: 700, padding: '6px 18px', borderRadius: '20px',
//               letterSpacing: '1px', textTransform: 'uppercase', display: 'inline-block', marginBottom: '16px'
//             }}>
//               🚗 Exclusive Vehicle Deals
//             </span>
//             <h2 className="fw-bold" style={{ fontSize: '36px', color: '#0f172a' }}>
//               Drive Your Dream Vehicle
//             </h2>
//             <p style={{ color: '#6b7280', maxWidth: '560px', margin: '0 auto' }}>
//               Explore our curated fleet of cars and bikes with unbeatable offers, manufacturer discounts, and flexible finance options.
//             </p>
//           </div>

//           {/* Promo Banner */}
//           <div style={{
//             background: 'linear-gradient(120deg, #0f172a, #1e3a8a)',
//             borderRadius: '20px', padding: '24px 32px', marginBottom: '40px',
//             display: 'flex', alignItems: 'center', justifyContent: 'space-between',
//             flexWrap: 'wrap', gap: '16px'
//           }}>
//             <div>
//               <p style={{ color: '#38bdf8', fontWeight: 700, margin: '0 0 4px', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px' }}>
//                 🔥 Limited Time Offer
//               </p>
//               <h4 style={{ color: 'white', margin: '0 0 4px', fontWeight: 800 }}>Save up to ₹1,50,000 on select vehicles</h4>
//               <p style={{ color: '#94a3b8', margin: 0, fontSize: '14px' }}>
//                 Exchange bonus + cashback + free insurance — all in one deal. Ends 31 July 2025.
//               </p>
//             </div>
//             <button style={{
//               background: 'linear-gradient(135deg, #38bdf8, #7c3aed)', border: 'none',
//               color: 'white', padding: '12px 28px', borderRadius: '50px',
//               fontWeight: 700, cursor: 'pointer', fontSize: '15px', whiteSpace: 'nowrap'
//             }}>
//               Claim Offer →
//             </button>
//           </div>

//           {/* Vehicle Cards */}
//           <div className="row g-4">
//             {vehicles.map(vehicle => (
//               <div className="col-md-6 col-lg-4" key={vehicle.id}>
//                 <div
//                   className="card border-0 h-100"
//                   style={{
//                     borderRadius: '20px', overflow: 'hidden',
//                     boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
//                     transition: 'transform 0.2s, box-shadow 0.2s',
//                     cursor: 'pointer'
//                   }}
//                   onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.14)' }}
//                   onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)' }}
//                 >
//                   {/* Card Top — Image */}
//                   <div style={{ position: 'relative', background: 'linear-gradient(135deg, #f1f5f9, #e2e8f0)', padding: '24px 20px 16px', textAlign: 'center' }}>
//                     {/* Badge */}
//                     <span style={{
//                       position: 'absolute', top: '14px', left: '14px',
//                       background: vehicle.badgeColor, color: 'white',
//                       fontSize: '11px', fontWeight: 700, padding: '4px 10px',
//                       borderRadius: '20px', letterSpacing: '0.5px'
//                     }}>
//                       {vehicle.badge}
//                     </span>
//                     {/* Discount */}
//                     <span style={{
//                       position: 'absolute', top: '14px', right: '14px',
//                       background: '#dc2626', color: 'white',
//                       fontSize: '11px', fontWeight: 700, padding: '4px 10px', borderRadius: '20px'
//                     }}>
//                       {vehicle.discount}
//                     </span>
//                     <img
//                       src={vehicle.image}
//                       alt={vehicle.name}
//                       style={{ height: '160px', maxWidth: '100%', objectFit: 'contain' }}
//                       onError={e => { e.target.src = 'https://via.placeholder.com/300x160?text=' + encodeURIComponent(vehicle.name); }}
//                     />
//                   </div>

//                   {/* Card Body */}
//                   <div className="card-body d-flex flex-column" style={{ padding: '18px 20px' }}>
//                     <p style={{ margin: '0 0 2px', fontSize: '12px', color: '#6b7280', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
//                       {vehicle.category}
//                     </p>
//                     <h6 style={{ fontWeight: 700, fontSize: '17px', margin: '0 0 10px', color: '#0f172a' }}>{vehicle.name}</h6>

//                     {/* Mini Specs */}
//                     <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
//                       {[
//                         { label: vehicle.fuel, icon: '⛽' },
//                         { label: vehicle.mileage, icon: '📊' },
//                         { label: vehicle.engine, icon: '⚙️' },
//                       ].map(({ label, icon }) => (
//                         <span key={label} style={{
//                           background: '#f1f5f9', border: '1px solid #e2e8f0',
//                           color: '#374151', fontSize: '11px', fontWeight: 600,
//                           padding: '3px 8px', borderRadius: '8px'
//                         }}>
//                           {icon} {label}
//                         </span>
//                       ))}
//                     </div>

//                     {/* Price */}
//                     <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '8px' }}>
//                       <span style={{ fontSize: '20px', fontWeight: 800, color: '#16a34a' }}>
//                         ₹ {new Intl.NumberFormat("en-IN").format(vehicle.price)}
//                       </span>
//                       <span style={{ fontSize: '13px', color: '#9ca3af', textDecoration: 'line-through' }}>
//                         ₹ {new Intl.NumberFormat("en-IN").format(vehicle.originalPrice)}
//                       </span>
//                     </div>

//                     {/* Offer pill */}
//                     <div style={{
//                       background: '#f0fdf4', border: '1px solid #bbf7d0',
//                       borderRadius: '10px', padding: '8px 12px', marginBottom: '16px'
//                     }}>
//                       <p style={{ margin: 0, fontSize: '12px', color: '#15803d', fontWeight: 600 }}>
//                         🎁 {vehicle.offer}
//                       </p>
//                     </div>

//                     {/* Color dots */}
//                     <div style={{ display: 'flex', gap: '6px', marginBottom: '16px', alignItems: 'center' }}>
//                       <span style={{ fontSize: '11px', color: '#9ca3af', fontWeight: 600 }}>Colors:</span>
//                       {vehicle.colors.map((color, i) => (
//                         <div key={i} style={{
//                           width: '18px', height: '18px', borderRadius: '50%', background: color,
//                           border: color === '#fff' ? '1.5px solid #d1d5db' : '1.5px solid transparent',
//                           boxShadow: '0 1px 4px rgba(0,0,0,0.15)'
//                         }} />
//                       ))}
//                     </div>

//                     {/* Actions */}
//                     <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
//                       <button
//                         onClick={() => setSelectedVehicle(vehicle)}
//                         style={{
//                           flex: 1, padding: '10px', borderRadius: '10px',
//                           border: '1.5px solid #1e3a8a', background: 'transparent',
//                           color: '#1e3a8a', fontWeight: 600, fontSize: '13px', cursor: 'pointer'
//                         }}
//                       >
//                         View Details
//                       </button>
//                       <button style={{
//                         flex: 1, padding: '10px', borderRadius: '10px', border: 'none',
//                         background: 'linear-gradient(135deg, #0f172a, #1e3a8a)',
//                         color: 'white', fontWeight: 700, fontSize: '13px', cursor: 'pointer'
//                       }}>
//                         Book Now 🚗
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Bottom CTA */}
//           <div className="text-center mt-5">
//             <p style={{ color: '#6b7280', marginBottom: '16px' }}>Looking for something specific? Our experts will help you find the perfect match.</p>
//             <button style={{
//               background: 'linear-gradient(135deg, #1e3a8a, #38bdf8)', border: 'none',
//               color: 'white', padding: '14px 40px', borderRadius: '50px',
//               fontWeight: 700, fontSize: '16px', cursor: 'pointer',
//               boxShadow: '0 8px 24px rgba(30,58,138,0.3)'
//             }}>
//               📞 Talk to a Vehicle Expert
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* ── Trending Products ── */}
//       <div className="container mb-5 mt-5">
//         <div className="text-center mb-5">
//           <h2 className="fw-bold">Trending Products</h2>
//         </div>
//         <div className="row g-4">
//           {data.map((product) => {
//             const indianPrice = Math.round(product.price * 83)
//             const formattedPrice = new Intl.NumberFormat("en-IN").format(indianPrice)
//             const inCart = cart.find(item => item.id === product.id)
//             return (
//               <div className="col-md-6 col-lg-4 col-xl-3" key={product.id}>
//                 <div className="card border-0 shadow-sm h-100 rounded-4 overflow-hidden">
//                   <div className="text-center p-3" style={{ background: "linear-gradient(to right, #f1f5f9, #ffffff)" }}>
//                     <img
//                       src={product.images[0]} className="img-fluid" alt={product.title}
//                       style={{ height: '200px', objectFit: 'contain' }}
//                     />
//                   </div>
//                   <div className="card-body d-flex flex-column">
//                     <p className="text-muted small mb-1">{product.category}</p>
//                     <h6 className="card-title fw-semibold">{product.title}</h6>
//                     <div className="mt-auto">
//                       <h5 className="text-success fw-bold">₹ {formattedPrice}</h5>
//                       <p className="small text-muted mb-2">Rating: {product.rating} ⭐</p>
//                       <button
//                         className="btn w-100 rounded-pill"
//                         onClick={() => addToCart(product)}
//                         style={{
//                           background: inCart
//                             ? 'linear-gradient(135deg, #16a34a, #15803d)'
//                             : 'linear-gradient(135deg, #0f172a, #1e3a8a)',
//                           color: 'white', border: 'none', fontWeight: 600, transition: 'all 0.2s'
//                         }}
//                       >
//                         {inCart ? `In Cart (${inCart.qty}) ✓` : 'Buy Now'}
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             )
//           })}
//         </div>
//       </div>
//     </>
//   )
// } 


















import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaTruck, FaShoppingCart, FaTimes, FaPlus, FaMinus, FaTrash, FaCar, FaGasPump, FaTachometerAlt, FaCog } from "react-icons/fa";
import { RiMoneyDollarCircleLine } from "react-icons/ri";
import { TbRosetteDiscount } from "react-icons/tb";
import { MdOutlineSupportAgent } from "react-icons/md";


const vehicles = [
  {
    id: 'v1',
    name: 'Maruti Suzuki Swift',
    category: 'Hatchback',
    // Using a reliable CDN-hosted image
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2P1fnOkYf1wA5fEQOJxTDeZfKwxxqNHxDKveVklSAJYc0JoWIfOn7RbE&s=10',
    price: 699000,
    originalPrice: 799000,
    discount: '13% OFF',
    badge: 'Best Seller',
    badgeColor: '#16a34a',
    fuel: 'Petrol / CNG',
    mileage: '22.38 km/l',
    engine: '1197 cc',
    topSpeed: '165 km/h',
    description: 'India\'s most loved hatchback with sporty design, powerful K-series engine, and outstanding fuel efficiency.',
    offer: '₹25,000 cashback + Free insurance for 1 year',
  },
  {
    id: 'v2',
    name: 'Hyundai Creta',
    category: 'SUV',
    image: 'https://imgd.aeplcdn.com/664x374/n/cw/ec/106815/creta-exterior-right-front-three-quarter-2.jpeg?isig=0&q=80',
    price: 1099000,
    originalPrice: 1250000,
    discount: '12% OFF',
    badge: 'Trending',
    badgeColor: '#7c3aed',
    fuel: 'Petrol / Diesel',
    mileage: '16.8 km/l',
    engine: '1497 cc',
    topSpeed: '175 km/h',
    description: 'Dominate the roads with the feature-packed Creta. Panoramic sunroof, ADAS, and a premium 10.25" touchscreen.',
    offer: '₹50,000 exchange bonus + 3 free services',
  },
  {
    id: 'v3',
    name: 'Tata Nexon EV',
    category: 'Electric SUV',
    image: 'https://www.carandbike.com/_next/image?url=https%3A%2F%2Fimages.carandbike.com%2Fcms%2Farticles%2F2024%2F8%2F3205535%2FTata_Nexon_EV_long_term_21_8997b342d0.jpg&w=1920&q=90',
    price: 1399000,
    originalPrice: 1549000,
    discount: '10% OFF',
    badge: 'Eco Choice',
    badgeColor: '#059669',
    fuel: 'Electric',
    mileage: '465 km range',
    engine: '30.2 kWh Battery',
    topSpeed: '150 km/h',
    description: 'Go green without compromise. 465 km real-world range, fast charging, and 7-year battery warranty.',
    offer: 'Govt. FAME-II subsidy + Free home charger worth ₹18,000',
  },
  {
    id: 'v4',
    name: 'Royal Enfield Bullet 350',
    category: 'Cruiser Bike',
    image: 'https://www.team-bhp.com/sites/default/files/styles/amp_high_res/public/Royal%20Enfield%20Bullet%20350%20Review.jpg',
    price: 175000,
    originalPrice: 195000,
    discount: '10% OFF',
    badge: 'Iconic',
    badgeColor: '#92400e',
    fuel: 'Petrol',
    mileage: '36 km/l',
    engine: '349 cc',
    topSpeed: '120 km/h',
    description: 'The legend rides on. Classic thump, new-gen fuel injection, and timeless style that defines Indian motorcycling.',
    offer: '₹10,000 accessories voucher + 5-year warranty',
  },
  {
    id: 'v5',
    name: 'Honda City',
    category: 'Sedan',
    image: 'https://imgd-ct.aeplcdn.com/664x415/n/cw/ec/219846/city-facelift-exterior-left-side-view-27.jpeg?isig=0&q=80',
    price: 1199000,
    originalPrice: 1349000,
    discount: '11% OFF',
    badge: 'Premium Pick',
    badgeColor: '#1e3a8a',
    fuel: 'Petrol / Hybrid',
    mileage: '24.1 km/l',
    engine: '1498 cc',
    topSpeed: '180 km/h',
    description: 'Refined, elegant, and powerful. Honda City\'s e:hybrid delivers unmatched efficiency in the sedan segment.',
    offer: 'No-cost EMI for 12 months + ₹30,000 loyalty bonus',
  },
  {
    id: 'v6',
    name: 'Mahindra Thar Roxx',
    category: '4x4 SUV',
    image: 'https://cdn-s3.autocarindia.com/legacy/cdni/ExtraImages/20250710014122_Mahindra%20Thar%20Roxx%20front%20quarter%20static.jpg?w=728&q=75',
    price: 1499000,
    originalPrice: 1650000,
    discount: '9% OFF',
    badge: 'Off-Road King',
    badgeColor: '#dc2626',
    fuel: 'Petrol / Diesel',
    mileage: '15.2 km/l',
    engine: '2184 cc',
    topSpeed: '160 km/h',
    description: 'Built for adventure. 4-door Thar Roxx with 4XPLOR 4WD, electronic diff-lock, and rugged go-anywhere capability.',
    offer: '₹75,000 adventure package + 3 years road-side assistance',
  },
]

// ── Shared button styles ──────────────────────────────────────────────────────

const primaryBtn = {
  width: '100%', padding: '12px', borderRadius: '12px', border: 'none',
  background: 'linear-gradient(135deg, #1e3a8a, #38bdf8)', color: 'white',
  fontWeight: 700, fontSize: '15px', cursor: 'pointer'
}

const secondaryBtn = {
  padding: '12px 20px', borderRadius: '12px', border: '1.5px solid #d1d5db',
  background: '#fff', color: '#374151', fontWeight: 600, fontSize: '14px', cursor: 'pointer'
}

const qtyBtn = {
  width: '28px', height: '28px', borderRadius: '8px', border: 'none',
  background: '#e5e7eb', color: '#374151', cursor: 'pointer',
  display: 'flex', alignItems: 'center', justifyContent: 'center'
}

// ── Placeholder image generator ───────────────────────────────────────────────
const getPlaceholder = (name) =>
  `https://placehold.co/664x374/e2e8f0/475569?text=${encodeURIComponent(name)}`

// ── Main Component ────────────────────────────────────────────────────────────

export default function Home() {
  const navigate = useNavigate()

  const [data, setData] = useState([])
  const [cart, setCart] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [checkoutStep, setCheckoutStep] = useState('cart')
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '' })
  const [formErrors, setFormErrors] = useState({})
  const [selectedVehicle, setSelectedVehicle] = useState(null)

  // ── FIX: Track confirmed order name separately so it persists after cart clear
  const [confirmedName, setConfirmedName] = useState('')

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("https://dummyjson.com/products?limit=8")
      const apiData = await res.json()
      setData(apiData.products)
    }
    fetchData()
  }, [])

  // ── Cart helpers ──────────────────────────────────────────────────────────

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id)
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
      }
      return [...prev, { ...product, qty: 1 }]
    })
    setIsCartOpen(true)
    setCheckoutStep('cart')
  }

  const updateQty = (id, delta) => {
    setCart(prev =>
      prev
        .map(item => item.id === id ? { ...item, qty: item.qty + delta } : item)
        .filter(item => item.qty > 0)
    )
  }

  const removeItem = (id) => setCart(prev => prev.filter(item => item.id !== id))

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)

  const cartTotal = cart.reduce((sum, item) => {
    return sum + Math.round(item.price * 83) * item.qty
  }, 0)

  const formattedTotal = new Intl.NumberFormat("en-IN").format(cartTotal)

  // ── Form validation ───────────────────────────────────────────────────────

  const validate = () => {
    const errors = {}
    if (!form.name.trim()) errors.name = 'Name is required'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) errors.email = 'Valid email required'
    if (!form.phone.trim() || !/^\d{10}$/.test(form.phone)) errors.phone = '10-digit phone required'
    if (!form.address.trim()) errors.address = 'Address is required'
    return errors
  }

  const handlePlaceOrder = () => {
    const errors = validate()
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors)
      return
    }
    setConfirmedName(form.name) // ── FIX: save name before clearing form
    setCheckoutStep('confirmed')
    setCart([])
    setForm({ name: '', email: '', phone: '', address: '' })
    setFormErrors({})
  }

  const closeCart = () => {
    setIsCartOpen(false)
    setCheckoutStep('cart')
  }

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <>
      {/* ── Floating Cart Button ── */}
      <button
        onClick={() => { setIsCartOpen(true); setCheckoutStep('cart') }}
        style={{
          position: 'fixed', top: '20px', right: '20px', zIndex: 1100,
          background: 'linear-gradient(135deg, #1e3a8a, #38bdf8)',
          border: 'none', borderRadius: '50px', padding: '10px 18px',
          color: 'white', fontWeight: '600', cursor: 'pointer',
          boxShadow: '0 4px 15px rgba(0,0,0,0.25)', display: 'flex', alignItems: 'center', gap: '8px'
        }}
      >
        <FaShoppingCart />
        {cartCount > 0 && (
          <span style={{
            background: '#ef4444', borderRadius: '50%', width: '22px', height: '22px',
            fontSize: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            {cartCount}
          </span>
        )}
      </button>

      {/* ── Cart / Checkout Drawer ── */}
      {isCartOpen && (
        <>
          <div
            onClick={closeCart}
            style={{
              position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)',
              zIndex: 1200, backdropFilter: 'blur(2px)'
            }}
          />
          <div style={{
            position: 'fixed', top: 0, right: 0, height: '100vh', width: '420px',
            maxWidth: '100vw', background: '#fff', zIndex: 1300,
            boxShadow: '-8px 0 40px rgba(0,0,0,0.18)', display: 'flex', flexDirection: 'column'
          }}>
            <div style={{
              padding: '20px 24px', borderBottom: '1px solid #e5e7eb',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              background: 'linear-gradient(120deg, #0f172a, #1e3a8a)', color: 'white'
            }}>
              <h5 style={{ margin: 0, fontWeight: 700 }}>
                {checkoutStep === 'cart' && '🛒 Your Cart'}
                {checkoutStep === 'details' && '📋 Delivery Details'}
                {checkoutStep === 'confirmed' && '✅ Order Placed!'}
              </h5>
              <button onClick={closeCart} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>
                <FaTimes size={20} />
              </button>
            </div>

            {checkoutStep === 'cart' && (
              <>
                <div style={{ flex: 1, overflowY: 'auto', padding: '16px 24px' }}>
                  {cart.length === 0 ? (
                    <div style={{ textAlign: 'center', marginTop: '60px', color: '#9ca3af' }}>
                      <FaShoppingCart size={48} style={{ marginBottom: '12px' }} />
                      <p style={{ fontSize: '16px' }}>Your cart is empty</p>
                    </div>
                  ) : (
                    cart.map(item => {
                      const price = Math.round(item.price * 83)
                      return (
                        <div key={item.id} style={{
                          display: 'flex', gap: '12px', marginBottom: '16px',
                          padding: '12px', borderRadius: '12px', background: '#f9fafb',
                          border: '1px solid #e5e7eb'
                        }}>
                          <img
                            src={item.images?.[0] || getPlaceholder(item.title)}
                            alt={item.title}
                            onError={e => { e.target.onerror = null; e.target.src = getPlaceholder(item.title) }}
                            style={{ width: '64px', height: '64px', objectFit: 'contain', borderRadius: '8px', background: '#fff' }}
                          />
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <p style={{ margin: '0 0 4px', fontWeight: 600, fontSize: '14px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                              {item.title}
                            </p>
                            <p style={{ margin: '0 0 8px', color: '#16a34a', fontWeight: 700, fontSize: '15px' }}>
                              ₹ {new Intl.NumberFormat("en-IN").format(price)}
                            </p>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <button onClick={() => updateQty(item.id, -1)} style={qtyBtn}><FaMinus size={10} /></button>
                              <span style={{ fontWeight: 600, minWidth: '20px', textAlign: 'center' }}>{item.qty}</span>
                              <button onClick={() => updateQty(item.id, 1)} style={qtyBtn}><FaPlus size={10} /></button>
                              <button onClick={() => removeItem(item.id)} style={{ ...qtyBtn, marginLeft: 'auto', background: '#fee2e2', color: '#ef4444' }}>
                                <FaTrash size={10} />
                              </button>
                            </div>
                          </div>
                        </div>
                      )
                    })
                  )}
                </div>
                {cart.length > 0 && (
                  <div style={{ padding: '16px 24px', borderTop: '1px solid #e5e7eb' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                      <span style={{ fontWeight: 600, fontSize: '16px' }}>Total</span>
                      <span style={{ fontWeight: 700, fontSize: '18px', color: '#16a34a' }}>₹ {formattedTotal}</span>
                    </div>
                    <button onClick={() => setCheckoutStep('details')} style={primaryBtn}>
                      Proceed to Checkout →
                    </button>
                  </div>
                )}
              </>
            )}

            {checkoutStep === 'details' && (
              <>
                <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px' }}>
                  <div style={{ background: '#f0fdf4', borderRadius: '12px', padding: '14px', marginBottom: '20px', border: '1px solid #bbf7d0' }}>
                    <p style={{ margin: '0 0 6px', fontWeight: 600, color: '#15803d' }}>Order Summary</p>
                    {cart.map(item => (
                      <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#374151', marginBottom: '2px' }}>
                        <span>{item.title.slice(0, 28)}… × {item.qty}</span>
                        <span>₹ {new Intl.NumberFormat("en-IN").format(Math.round(item.price * 83) * item.qty)}</span>
                      </div>
                    ))}
                    <div style={{ borderTop: '1px dashed #86efac', marginTop: '8px', paddingTop: '8px', display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                      <span>Total</span>
                      <span style={{ color: '#16a34a' }}>₹ {formattedTotal}</span>
                    </div>
                  </div>
                  {[
                    { key: 'name', label: 'Full Name', placeholder: 'Ravi Kumar', type: 'text' },
                    { key: 'email', label: 'Email', placeholder: 'ravi@example.com', type: 'email' },
                    { key: 'phone', label: 'Phone Number', placeholder: '9876543210', type: 'tel' },
                    { key: 'address', label: 'Delivery Address', placeholder: '123, MG Road, Mumbai - 400001', type: 'text' },
                  ].map(field => (
                    <div key={field.key} style={{ marginBottom: '14px' }}>
                      <label style={{ display: 'block', fontWeight: 600, fontSize: '13px', marginBottom: '4px', color: '#374151' }}>
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        placeholder={field.placeholder}
                        value={form[field.key]}
                        onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                        style={{
                          width: '100%', padding: '10px 14px', borderRadius: '10px',
                          border: formErrors[field.key] ? '1.5px solid #ef4444' : '1.5px solid #d1d5db',
                          fontSize: '14px', outline: 'none', boxSizing: 'border-box'
                        }}
                      />
                      {formErrors[field.key] && (
                        <p style={{ color: '#ef4444', fontSize: '12px', margin: '4px 0 0' }}>{formErrors[field.key]}</p>
                      )}
                    </div>
                  ))}
                </div>
                <div style={{ padding: '16px 24px', borderTop: '1px solid #e5e7eb', display: 'flex', gap: '10px' }}>
                  <button onClick={() => setCheckoutStep('cart')} style={secondaryBtn}>← Back</button>
                  <button onClick={handlePlaceOrder} style={{ ...primaryBtn, flex: 1 }}>Place Order 🎉</button>
                </div>
              </>
            )}

            {checkoutStep === 'confirmed' && (
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '32px', textAlign: 'center' }}>
                <div style={{ fontSize: '72px', marginBottom: '16px' }}>🎉</div>
                <h4 style={{ fontWeight: 700, color: '#15803d', marginBottom: '8px' }}>Order Confirmed!</h4>
                <p style={{ color: '#6b7280', marginBottom: '24px' }}>
                  {/* ── FIX: use confirmedName which is saved before cart/form clear */}
                  Thank you, {confirmedName || 'valued customer'}! Your order has been placed and will be delivered soon.
                </p>
                <button onClick={closeCart} style={primaryBtn}>Continue Shopping</button>
              </div>
            )}
          </div>
        </>
      )}

      {/* ── Vehicle Detail Modal ── */}
      {selectedVehicle && (
        <>
          <div
            onClick={() => setSelectedVehicle(null)}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 2000, backdropFilter: 'blur(3px)' }}
          />
          <div style={{
            position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
            width: '680px', maxWidth: '95vw', maxHeight: '90vh', overflowY: 'auto',
            background: '#fff', borderRadius: '20px', zIndex: 2100,
            boxShadow: '0 25px 60px rgba(0,0,0,0.3)'
          }}>
            {/* Modal Header */}
            <div style={{ position: 'relative', background: 'linear-gradient(120deg, #0f172a, #1e3a8a)', borderRadius: '20px 20px 0 0', padding: '24px' }}>
              <button
                onClick={() => setSelectedVehicle(null)}
                style={{ position: 'absolute', top: '16px', right: '16px', background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: '50%', width: '36px', height: '36px', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <FaTimes size={16} />
              </button>
              <span style={{ background: selectedVehicle.badgeColor, color: 'white', fontSize: '11px', fontWeight: 700, padding: '4px 12px', borderRadius: '20px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                {selectedVehicle.badge}
              </span>
              <h3 style={{ color: 'white', margin: '10px 0 4px', fontWeight: 700, fontSize: '24px' }}>{selectedVehicle.name}</h3>
              <p style={{ color: '#93c5fd', margin: 0 }}>{selectedVehicle.category}</p>
            </div>

            {/* Modal Body */}
            <div style={{ padding: '24px' }}>
              {/* Image */}
              <div style={{ background: '#f1f5f9', borderRadius: '16px', padding: '20px', textAlign: 'center', marginBottom: '20px' }}>
                <img
                  src={selectedVehicle.image}
                  alt={selectedVehicle.name}
                  style={{ maxHeight: '220px', maxWidth: '100%', objectFit: 'contain' }}
                  onError={e => { e.target.onerror = null; e.target.src = getPlaceholder(selectedVehicle.name) }}
                />
              </div>

              {/* Price & Offer */}
              <div style={{ background: 'linear-gradient(135deg, #f0fdf4, #ecfdf5)', border: '1px solid #bbf7d0', borderRadius: '14px', padding: '16px', marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', flexWrap: 'wrap', marginBottom: '8px' }}>
                  <span style={{ fontSize: '28px', fontWeight: 800, color: '#15803d' }}>
                    ₹ {new Intl.NumberFormat("en-IN").format(selectedVehicle.price)}
                  </span>
                  <span style={{ fontSize: '16px', color: '#9ca3af', textDecoration: 'line-through' }}>
                    ₹ {new Intl.NumberFormat("en-IN").format(selectedVehicle.originalPrice)}
                  </span>
                  <span style={{ background: '#dc2626', color: 'white', fontSize: '13px', fontWeight: 700, padding: '3px 10px', borderRadius: '8px' }}>
                    {selectedVehicle.discount}
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                  <span style={{ fontSize: '18px' }}>🎁</span>
                  <p style={{ margin: 0, color: '#166534', fontWeight: 600, fontSize: '14px' }}>
                    Special Offer: {selectedVehicle.offer}
                  </p>
                </div>
              </div>

              {/* Description */}
              <p style={{ color: '#4b5563', lineHeight: '1.7', marginBottom: '20px', fontSize: '15px' }}>
                {selectedVehicle.description}
              </p>

              {/* Specs Grid */}
              <h6 style={{ fontWeight: 700, color: '#111827', marginBottom: '12px', fontSize: '15px' }}>Key Specifications</h6>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '24px' }}>
                {[
                  { icon: <FaGasPump />, label: 'Fuel Type', value: selectedVehicle.fuel },
                  { icon: <FaTachometerAlt />, label: 'Mileage', value: selectedVehicle.mileage },
                  { icon: <FaCog />, label: 'Engine', value: selectedVehicle.engine },
                  { icon: <FaCar />, label: 'Top Speed', value: selectedVehicle.topSpeed },
                ].map(({ icon, label, value }) => (
                  <div key={label} style={{ background: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: '12px', padding: '14px', display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <span style={{ color: '#1e3a8a', fontSize: '20px' }}>{icon}</span>
                    <div>
                      <p style={{ margin: 0, fontSize: '11px', color: '#9ca3af', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{label}</p>
                      <p style={{ margin: 0, fontWeight: 700, fontSize: '14px', color: '#111827' }}>{value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div style={{ display: 'flex', gap: '12px' }}>
                <button
                  onClick={() => setSelectedVehicle(null)}
                  style={{ ...secondaryBtn, flex: 1 }}
                >
                  ← Back
                </button>

                {/* ── FIX: Book Test Drive now has onClick handler ── */}
                <button
                  onClick={() => {
                    alert(`✅ Test Drive booked for ${selectedVehicle.name}!\nOur team will contact you within 24 hours.`)
                    setSelectedVehicle(null)
                  }}
                  style={{ ...primaryBtn, flex: 2 }}
                >
                  🚗 Book Test Drive
                </button>

                {/* ── FIX: Get Best Price now has onClick handler ── */}
                <button
                  onClick={() => {
                    alert(`💰 Best Price Request sent for ${selectedVehicle.name}!\nOur price specialist will call you shortly.`)
                    setSelectedVehicle(null)
                  }}
                  style={{
                    flex: 2, padding: '12px', borderRadius: '12px', border: 'none',
                    background: 'linear-gradient(135deg, #16a34a, #15803d)', color: 'white',
                    fontWeight: 700, fontSize: '15px', cursor: 'pointer'
                  }}
                >
                  💰 Get Best Price
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* ── Hero Section ── */}
      <div
        className='container-fluid py-5'
        style={{ background: "linear-gradient(120deg, #0f172a, #1e3a8a, #38bdf8)", color: "white" }}
      >
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <span className="badge bg-light text-dark mb-3 px-3 py-2">New Collection 2025</span>
              <h1 className="fw-bold mb-3" style={{ fontSize: "42px" }}>
                Modern Laptops <br /> Collection
              </h1>
              <p className="mb-4" style={{ color: "#e5e7eb" }}>
                Discover premium laptops with powerful performance, stylish design and best prices in India.
              </p>
              {/* ── FIX: Shop Now now navigates to the laptops category page ── */}
              <button
                className="btn btn-light px-4 py-2 rounded-pill shadow"
                onClick={() => navigate('/category/laptops')}
              >
                Shop Now
              </button>
            </div>
            <div className="col-lg-6 text-center">
              <img
                src="https://shopify-xrh7.onrender.com/hero.png"
                className='img-fluid' alt="Laptop Banner"
                style={{ maxHeight: "380px" }}
                onError={e => { e.target.onerror = null; e.target.src = getPlaceholder('Laptop Banner') }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── Feature Cards ── */}
      <div className="container my-5">
        <div className="row text-center g-4">
          {[
            { icon: <FaTruck size={32} />, title: 'Free Delivery', desc: 'Fast delivery across India', bg: 'linear-gradient(135deg, #6366f1, #8b5cf6)' },
            { icon: <RiMoneyDollarCircleLine size={32} />, title: 'Best Price', desc: 'Affordable and premium quality', bg: 'linear-gradient(135deg, #0ea5e9, #22c55e)' },
            { icon: <TbRosetteDiscount size={32} />, title: 'Special Offers', desc: 'Weekly discounts available', bg: 'linear-gradient(135deg, #f59e0b, #ef4444)' },
            { icon: <MdOutlineSupportAgent size={32} />, title: '24/7 Support', desc: 'We are here to help you', bg: 'linear-gradient(135deg, #10b981, #14b8a6)' },
          ].map(({ icon, title, desc, bg }) => (
            <div className="col-md-3" key={title}>
              <div className="p-4 rounded-4 h-100 text-white" style={{ background: bg }}>
                {icon}
                <h6 className="mt-3 fw-semibold">{title}</h6>
                <p className="small mb-0">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Vehicle Showcase Section ── */}
      <div style={{ background: 'linear-gradient(180deg, #f8fafc, #f1f5f9)', padding: '60px 0' }}>
        <div className="container">
          {/* Section Header */}
          <div className="text-center mb-5">
            <span style={{
              background: 'linear-gradient(135deg, #1e3a8a, #38bdf8)', color: 'white',
              fontSize: '12px', fontWeight: 700, padding: '6px 18px', borderRadius: '20px',
              letterSpacing: '1px', textTransform: 'uppercase', display: 'inline-block', marginBottom: '16px'
            }}>
              🚗 Exclusive Vehicle Deals
            </span>
            <h2 className="fw-bold" style={{ fontSize: '36px', color: '#0f172a' }}>
              Drive Your Dream Vehicle
            </h2>
            <p style={{ color: '#6b7280', maxWidth: '560px', margin: '0 auto' }}>
              Explore our curated fleet of cars and bikes with unbeatable offers, manufacturer discounts, and flexible finance options.
            </p>
          </div>

          {/* Promo Banner */}
          <div style={{
            background: 'linear-gradient(120deg, #0f172a, #1e3a8a)',
            borderRadius: '20px', padding: '24px 32px', marginBottom: '40px',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            flexWrap: 'wrap', gap: '16px'
          }}>
            <div>
              <p style={{ color: '#38bdf8', fontWeight: 700, margin: '0 0 4px', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                🔥 Limited Time Offer
              </p>
              <h4 style={{ color: 'white', margin: '0 0 4px', fontWeight: 800 }}>Save up to ₹1,50,000 on select vehicles</h4>
              <p style={{ color: '#94a3b8', margin: 0, fontSize: '14px' }}>
                Exchange bonus + cashback + free insurance — all in one deal. Ends 31 July 2025.
              </p>
            </div>
            <button style={{
              background: 'linear-gradient(135deg, #38bdf8, #7c3aed)', border: 'none',
              color: 'white', padding: '12px 28px', borderRadius: '50px',
              fontWeight: 700, cursor: 'pointer', fontSize: '15px', whiteSpace: 'nowrap'
            }}>
              Claim Offer →
            </button>
          </div>

          {/* Vehicle Cards */}
          <div className="row g-4">
            {vehicles.map(vehicle => (
              <div className="col-md-6 col-lg-4" key={vehicle.id}>
                <div
                  className="card border-0 h-100"
                  style={{
                    borderRadius: '20px', overflow: 'hidden',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                    transition: 'transform 0.2s, box-shadow 0.2s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.14)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)' }}
                >
                  {/* Card Top — Image */}
                  <div style={{ position: 'relative', background: 'linear-gradient(135deg, #f1f5f9, #e2e8f0)', padding: '24px 20px 16px', textAlign: 'center' }}>
                    {/* Badge */}
                    <span style={{
                      position: 'absolute', top: '14px', left: '14px',
                      background: vehicle.badgeColor, color: 'white',
                      fontSize: '11px', fontWeight: 700, padding: '4px 10px',
                      borderRadius: '20px', letterSpacing: '0.5px'
                    }}>
                      {vehicle.badge}
                    </span>
                    {/* Discount */}
                    <span style={{
                      position: 'absolute', top: '14px', right: '14px',
                      background: '#dc2626', color: 'white',
                      fontSize: '11px', fontWeight: 700, padding: '4px 10px', borderRadius: '20px'
                    }}>
                      {vehicle.discount}
                    </span>
                    <img
                      src={vehicle.image}
                      alt={vehicle.name}
                      style={{ height: '160px', maxWidth: '100%', objectFit: 'contain' }}
                      onError={e => { e.target.onerror = null; e.target.src = getPlaceholder(vehicle.name) }}
                    />
                  </div>

                  {/* Card Body */}
                  <div className="card-body d-flex flex-column" style={{ padding: '18px 20px' }}>
                    <p style={{ margin: '0 0 2px', fontSize: '12px', color: '#6b7280', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      {vehicle.category}
                    </p>
                    <h6 style={{ fontWeight: 700, fontSize: '17px', margin: '0 0 10px', color: '#0f172a' }}>{vehicle.name}</h6>

                    {/* Mini Specs */}
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
                      {[
                        { label: vehicle.fuel, icon: '⛽' },
                        { label: vehicle.mileage, icon: '📊' },
                        { label: vehicle.engine, icon: '⚙️' },
                      ].map(({ label, icon }) => (
                        <span key={label} style={{
                          background: '#f1f5f9', border: '1px solid #e2e8f0',
                          color: '#374151', fontSize: '11px', fontWeight: 600,
                          padding: '3px 8px', borderRadius: '8px'
                        }}>
                          {icon} {label}
                        </span>
                      ))}
                    </div>

                    {/* Price */}
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '8px' }}>
                      <span style={{ fontSize: '20px', fontWeight: 800, color: '#16a34a' }}>
                        ₹ {new Intl.NumberFormat("en-IN").format(vehicle.price)}
                      </span>
                      <span style={{ fontSize: '13px', color: '#9ca3af', textDecoration: 'line-through' }}>
                        ₹ {new Intl.NumberFormat("en-IN").format(vehicle.originalPrice)}
                      </span>
                    </div>

                    {/* Offer pill */}
                    <div style={{
                      background: '#f0fdf4', border: '1px solid #bbf7d0',
                      borderRadius: '10px', padding: '8px 12px', marginBottom: '16px'
                    }}>
                      <p style={{ margin: 0, fontSize: '12px', color: '#15803d', fontWeight: 600 }}>
                        🎁 {vehicle.offer}
                      </p>
                    </div>

                    {/* Actions */}
                    <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
                      <button
                        onClick={() => setSelectedVehicle(vehicle)}
                        style={{
                          flex: 1, padding: '10px', borderRadius: '10px',
                          border: '1.5px solid #1e3a8a', background: 'transparent',
                          color: '#1e3a8a', fontWeight: 600, fontSize: '13px', cursor: 'pointer'
                        }}
                      >
                        View Details
                      </button>

                      {/* ── FIX: Book Now button now has onClick handler ── */}
                      <button
                        onClick={() => {
                          setSelectedVehicle(vehicle)
                          setCheckoutStep('details')
                          setIsCartOpen(true)
                        }}
                        style={{
                          flex: 1, padding: '10px', borderRadius: '10px', border: 'none',
                          background: 'linear-gradient(135deg, #0f172a, #1e3a8a)',
                          color: 'white', fontWeight: 700, fontSize: '13px', cursor: 'pointer'
                        }}
                      >
                        Book Now 🚗
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-5">
            <p style={{ color: '#6b7280', marginBottom: '16px' }}>Looking for something specific? Our experts will help you find the perfect match.</p>
            <button style={{
              background: 'linear-gradient(135deg, #1e3a8a, #38bdf8)', border: 'none',
              color: 'white', padding: '14px 40px', borderRadius: '50px',
              fontWeight: 700, fontSize: '16px', cursor: 'pointer',
              boxShadow: '0 8px 24px rgba(30,58,138,0.3)'
            }}>
              📞 Talk to a Vehicle Expert
            </button>
          </div>
        </div>
      </div>

      {/* ── Trending Products ── */}
      <div className="container mb-5 mt-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Trending Products</h2>
        </div>
        <div className="row g-4">
          {data.map((product) => {
            const indianPrice = Math.round(product.price * 83)
            const formattedPrice = new Intl.NumberFormat("en-IN").format(indianPrice)
            const inCart = cart.find(item => item.id === product.id)
            return (
              <div className="col-md-6 col-lg-4 col-xl-3" key={product.id}>
                <div className="card border-0 shadow-sm h-100 rounded-4 overflow-hidden">
                  <div className="text-center p-3" style={{ background: "linear-gradient(to right, #f1f5f9, #ffffff)" }}>
                    <img
                      src={product.images?.[0] || getPlaceholder(product.title)}
                      className="img-fluid" alt={product.title}
                      style={{ height: '200px', objectFit: 'contain' }}
                      onError={e => { e.target.onerror = null; e.target.src = getPlaceholder(product.title) }}
                    />
                  </div>
                  <div className="card-body d-flex flex-column">
                    <p className="text-muted small mb-1">{product.category}</p>
                    <h6 className="card-title fw-semibold">{product.title}</h6>
                    <div className="mt-auto">
                      <h5 className="text-success fw-bold">₹ {formattedPrice}</h5>
                      <p className="small text-muted mb-2">Rating: {product.rating} ⭐</p>
                      <button
                        className="btn w-100 rounded-pill"
                        onClick={() => addToCart(product)}
                        style={{
                          background: inCart
                            ? 'linear-gradient(135deg, #16a34a, #15803d)'
                            : 'linear-gradient(135deg, #0f172a, #1e3a8a)',
                          color: 'white', border: 'none', fontWeight: 600, transition: 'all 0.2s'
                        }}
                      >
                        {inCart ? `In Cart (${inCart.qty}) ✓` : 'Buy Now'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}