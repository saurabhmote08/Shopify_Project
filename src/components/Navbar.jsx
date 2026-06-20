// import React from 'react'
// import { Link } from 'react-router-dom'
// import { IoIosPerson } from "react-icons/io";
// import { MdShoppingCart } from "react-icons/md";
// import { MdDarkMode } from "react-icons/md";

// export default function Navbar() {
//   return (
//       <>
//  <nav className="navbar navbar-expand-lg bg-body-tertiary">
//   <div className="container-fluid">
//     <a className="navbar-brand" href="#">Shopify</a>
//     <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
//       <span className="navbar-toggler-icon" />
//     </button>
//     <div className="collapse navbar-collapse" id="navbarSupportedContent">
//       <ul className="navbar-nav me-auto mb-2 mb-lg-0">
//       <form className="d-flex" role="search">
//         <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
//         <button className="btn btn-outline-success" type="submit">Search</button>
//       </form>
//         <li className="nav-item">
//           <Link className="nav-link" to="/products">Products</Link>
//         </li>
//           <li className="nav-item">
//           <Link className="nav-link" to="/categories">Categories</Link>
//         </li>
//         <li className="nav-item">
//           <Link className="nav-link" to="/users">Users</Link>
//         </li>
//         <li className="nav-item">
//           <Link className="nav-link" to="/login">Login<IoIosPerson /></Link>
//         </li>
//         <li className="nav-item">
//           <Link className="nav-link" to="cart" ><MdShoppingCart /></Link>
//         </li>
//         <li className="nav-item">
//           <Link className="nav-link" ><MdDarkMode /></Link>       
//         </li>
//       </ul>
     
//     </div>
//   </div>
// </nav>

//       </>
      
//   )
// }






// import React, { useState, useEffect } from 'react'
// import { Link } from 'react-router-dom'
// import { IoIosPerson } from "react-icons/io";
// import { MdShoppingCart, MdDarkMode, MdLightMode, MdDelete, MdFavorite, MdLogout } from "react-icons/md";

// export default function Navbar() {

//   const [darkMode, setDarkMode] = useState(false);
//   const [isLoggedIn, setIsLoggedIn] = useState(false);

//   // check login from localStorage
//   useEffect(() => {
//     const user = localStorage.getItem("user");
//     if (user) {
//       setIsLoggedIn(true);
//     }
//   }, []);

//   useEffect(() => {
//     if (darkMode) {
//       document.body.classList.add("dark-mode");
//     } else {
//       document.body.classList.remove("dark-mode");
//     }
//   }, [darkMode]);

//   // logout function
//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     setIsLoggedIn(false);
//   };

//   return (
    

//     <nav className={`navbar navbar-expand-lg ${darkMode ? "navbar-dark bg-dark" : "bg-body-tertiary"}`}>
//       <div className="container-fluid">

//         {/* Logo */}
//         <Link className="navbar-brand fw-bold" to="/">Shopify</Link>

//         <button
//           className="navbar-toggler"
//           type="button"
//           data-bs-toggle="collapse"
//           data-bs-target="#navbarSupportedContent"
//         >
//           <span className="navbar-toggler-icon" />
//         </button>

//         <div className="collapse navbar-collapse" id="navbarSupportedContent">

//           {/* Search Bar */}
//           <form className="d-flex me-auto" role="search">
//             <input
//               className="form-control me-2"
//               type="search"
//               placeholder="Search products"
//             />
//             <button className="btn btn-outline-success" type="submit">
//               Search
//             </button>
//           </form>

//           <ul className="navbar-nav mb-2 mb-lg-0 align-items-center">

//             {/* Home */}
//             <li className="nav-item">
//               <Link className="nav-link" to="/">Home</Link>
//             </li>

//             {/* Products */}
//             <li className="nav-item">
//               <Link className="nav-link" to="/products">Products</Link>
//             </li>

//             {/* Categories */}
//             <li className="nav-item">
//               <Link className="nav-link" to="/categories">Categories</Link>
//             </li>

//             {/* Users */}
//             <li className="nav-item">
//               <Link className="nav-link" to="/users">Users</Link>
//             </li>

//             {/* If NOT logged in show Login + Register */}
//             {!isLoggedIn && (
//               <>
//                 <li className="nav-item">
//                   <Link className="nav-link" to="/login">
//                     Login <IoIosPerson />
//                   </Link>
//                 </li>

//                 <li className="nav-item">
//                   <Link className="nav-link" to="/register">
//                     Register
//                   </Link>
//                 </li>
//               </>
//             )}

//             {/* If logged in show Profile + Logout */}
//             {isLoggedIn && (
//               <>
//                 <li className="nav-item">
//                   <Link className="nav-link" to="/profile">
//                     Profile <IoIosPerson />
//                   </Link>
//                 </li>

//                 <li className="nav-item">
//                   <button className="btn btn-outline-danger ms-2" onClick={handleLogout}>
//                     Logout <MdLogout />
//                   </button>
//                 </li>
//               </>
//             )}

//             {/* Delete User */}
//             <li className="nav-item">
//               <Link className="nav-link text-danger" to="/delete">
//                 Delete <MdDelete />
//               </Link>
//             </li>

//             {/* Wishlist */}
//             <li className="nav-item">
//               <Link className="nav-link" to="/wishlist">
//                 <MdFavorite size={22} />
//               </Link>
//             </li>

//             {/* Cart with count */}
//             <li className="nav-item">
//               <Link className="nav-link position-relative" to="/cart">
//                 <MdShoppingCart size={22} />
//                 <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
//                 </span>
//               </Link>
//             </li>

//             {/* Dark Mode Button */}
//             <li className="nav-item">
//               <button
//                 className="nav-link btn"
//                 onClick={() => setDarkMode(!darkMode)}
//               >
//                 {darkMode ? <MdLightMode size={22} /> : <MdDarkMode size={22} />}
//               </button>
//             </li>

//           </ul>
//         </div>
//       </div>
//     </nav>
//   );
// }














// // Navbar.jsx

// import React, { useState, useEffect } from 'react'
// import { Link } from 'react-router-dom'
// import { IoIosPerson } from "react-icons/io";
// import { MdShoppingCart, MdDarkMode, MdLightMode, MdDelete, MdFavorite, MdLogout } from "react-icons/md";

// export default function Navbar() {

//   const [darkMode, setDarkMode] = useState(false);
//   const [isLoggedIn, setIsLoggedIn] = useState(false);

//   // LOGIN CHECK
//   useEffect(() => {
//     const user = localStorage.getItem("user");
//     if (user) setIsLoggedIn(true);
//   }, []);

//   // DARK MODE SAVE
//   useEffect(() => {
//     const savedMode = localStorage.getItem("darkMode");
//     if (savedMode === "true") setDarkMode(true);
//   }, []);

//   // APPLY DARK MODE TO FULL WEBSITE
//   useEffect(() => {
//     if (darkMode) {
//       document.body.classList.add("dark-mode");
//       localStorage.setItem("darkMode", true);
//     } else {
//       document.body.classList.remove("dark-mode");
//       localStorage.setItem("darkMode", false);
//     }
//   }, [darkMode]);

//   // LOGOUT
//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     setIsLoggedIn(false);
//   };

//   return (
//     <nav className={`navbar navbar-expand-lg ${darkMode ? "navbar-dark bg-dark" : "bg-light"}`}>
//       <div className="container-fluid">

//         <Link className="navbar-brand fw-bold" to="/">Shopify</Link>

//         <button
//           className="navbar-toggler"
//           type="button"
//           data-bs-toggle="collapse"
//           data-bs-target="#navbarSupportedContent"
//         >
//           <span className="navbar-toggler-icon" />
//         </button>

//         <div className="collapse navbar-collapse" id="navbarSupportedContent">

//           {/* SEARCH */}
//           <form className="d-flex me-auto">
//             <input className="form-control me-2" type="search" placeholder="Search products" />
//             <button className="btn btn-outline-success">Search</button>
//           </form>

//           <ul className="navbar-nav mb-2 mb-lg-0 align-items-center">

//             <li className="nav-item">
//               <Link className="nav-link" to="/">Home</Link>
//             </li>

//             <li className="nav-item">
//               <Link className="nav-link" to="/products">Products</Link>
//             </li>

//             <li className="nav-item">
//               <Link className="nav-link" to="/categories">Categories</Link>
//             </li>

//             <li className="nav-item">
//               <Link className="nav-link" to="/users">Users</Link>
//             </li>

//             {/* LOGIN / LOGOUT */}
//             {!isLoggedIn ? (
//               <>
//                 <li className="nav-item">
//                   <Link className="nav-link" to="/login">
//                     Login <IoIosPerson />
//                   </Link>
//                 </li>

//                 <li className="nav-item">
//                   <Link className="nav-link" to="/register">Register</Link>
//                 </li>
//               </>
//             ) : (
//               <>
//                 <li className="nav-item">
//                   <Link className="nav-link" to="/profile">
//                     Profile <IoIosPerson />
//                   </Link>
//                 </li>

//                 <li className="nav-item">
//                   <button className="btn btn-outline-danger ms-2" onClick={handleLogout}>
//                     Logout <MdLogout />
//                   </button>
//                 </li>
//               </>
//             )}

//             {/* DELETE */}
//             <li className="nav-item">
//               <Link className="nav-link text-danger" to="/delete">
//                 Delete <MdDelete />
//               </Link>
//             </li>

//             {/* WISHLIST */}
//             <li className="nav-item">
//               <Link className="nav-link" to="/wishlist">
//                 <MdFavorite size={22} />
//               </Link>
//             </li>

//             {/* CART */}
//             <li className="nav-item">
//               <Link className="nav-link position-relative" to="/cart">
//                 <MdShoppingCart size={22} />
//               </Link>
//             </li>

//             {/* DARK MODE ICON BUTTON */}
//             <li className="nav-item">
//               <button className="nav-link btn" onClick={() => setDarkMode(!darkMode)}>
//                 {darkMode ? <MdLightMode size={24} /> : <MdDarkMode size={24} />}
//               </button>
//             </li>

//           </ul>
//         </div>
//       </div>
//     </nav>
//   );
// }





// Navbar.jsx

import React, { useState, useEffect, useContext } from 'react'
import { CartContext } from '../pages/CartContext'
import { useSearch } from '../pages/SearchContext'
import { Link, useNavigate } from 'react-router-dom'
import { IoIosPerson } from "react-icons/io"
import { MdShoppingCart, MdDarkMode, MdLightMode, MdLogout } from "react-icons/md"

export default function Navbar() {

  const { cart } = useContext(CartContext)
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)
  const { setSearchQuery } = useSearch()
  const navigate = useNavigate()

  const [darkMode, setDarkMode] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  // LOGIN CHECK
  useEffect(() => {
    const user = localStorage.getItem("user")
    if (user) setIsLoggedIn(true)
  }, [])

  // DARK MODE LOAD FROM STORAGE
  useEffect(() => {
    const savedMode = localStorage.getItem("darkMode")
    if (savedMode === "true") setDarkMode(true)
  }, [])

  // APPLY DARK MODE TO FULL WEBSITE
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode")
      localStorage.setItem("darkMode", true)
    } else {
      document.body.classList.remove("dark-mode")
      localStorage.setItem("darkMode", false)
    }
  }, [darkMode])

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("user")
    setIsLoggedIn(false)
  }

  // SEARCH
  const handleSearch = (e) => {
    setSearchQuery(e.target.value)
    navigate('/products')
  }

  return (
    <>
      <style>{`
        .custom-navbar {
          background: ${darkMode ? '#1a1a1a' : '#ffffff'};
          border-bottom: 1px solid ${darkMode ? '#333' : '#e5e5e5'};
          padding: 12px 0;
          transition: background 0.3s ease;
        }

        .custom-navbar .navbar-brand {
          font-size: 1.6rem;
          font-weight: 800;
          color: ${darkMode ? '#fff' : '#111'};
          letter-spacing: -0.5px;
          text-decoration: none;
        }

        .search-wrapper {
          position: relative;
          width: 100%;
          max-width: 420px;
        }

        .search-wrapper input {
          width: 100%;
          padding: 10px 48px 10px 18px;
          border: 2px solid ${darkMode ? '#444' : '#ddd'};
          border-radius: 8px;
          font-size: 0.95rem;
          background: ${darkMode ? '#2a2a2a' : '#f8f8f8'};
          color: ${darkMode ? '#fff' : '#111'};
          outline: none;
          transition: border-color 0.2s;
        }

        .search-wrapper input::placeholder {
          color: ${darkMode ? '#888' : '#aaa'};
        }

        .search-wrapper input:focus {
          border-color: #3b82f6;
          background: ${darkMode ? '#333' : '#fff'};
        }

        .search-wrapper button {
          position: absolute;
          right: 0;
          top: 0;
          bottom: 0;
          width: 46px;
          border: none;
          border-radius: 0 8px 8px 0;
          background: #3b82f6;
          color: white;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s;
        }

        .search-wrapper button:hover {
          background: #2563eb;
        }

        .nav-text-links {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .nav-text-links a {
          font-size: 1rem;
          font-weight: 600;
          color: ${darkMode ? '#ddd' : '#222'};
          text-decoration: none;
          padding: 6px 10px;
          border-radius: 6px;
          transition: color 0.2s, background 0.2s;
        }

        .nav-text-links a:hover {
          color: #3b82f6;
          background: ${darkMode ? '#2a2a2a' : '#f0f4ff'};
        }

        .icon-group {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .icon-btn {
          background: none;
          border: none;
          cursor: pointer;
          color: ${darkMode ? '#ddd' : '#333'};
          padding: 8px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s, color 0.2s;
          position: relative;
          text-decoration: none;
        }

        .icon-btn:hover {
          background: ${darkMode ? '#2a2a2a' : '#f0f0f0'};
          color: #3b82f6;
        }

        .cart-badge {
          position: absolute;
          top: 2px;
          right: 2px;
          background: #3b82f6;
          color: white;
          font-size: 0.6rem;
          font-weight: 700;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .logout-btn {
          background: none;
          border: none;
          cursor: pointer;
          color: ${darkMode ? '#ddd' : '#333'};
          padding: 8px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 0.9rem;
          font-weight: 500;
          transition: background 0.2s, color 0.2s;
        }

        .logout-btn:hover {
          background: #fff0f0;
          color: #dc2626;
        }

        @media (max-width: 768px) {
          .nav-text-links {
            display: none;
          }
          .search-wrapper {
            max-width: 200px;
          }
        }
      `}</style>

      <nav className="custom-navbar navbar navbar-expand-lg">
        <div className="container d-flex align-items-center gap-4">

          {/* BRAND */}
          <Link className="navbar-brand" to="/">Shopify</Link>

          {/* SEARCH */}
          <div className="search-wrapper mx-auto">
            <input
              type="search"
              placeholder="Search products..."
              onChange={handleSearch}
            />
            <button>
              <svg width="16" height="16" fill="white" viewBox="0 0 24 24">
                <path d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"
                  stroke="white" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
              </svg>
            </button>
          </div>

          {/* RIGHT SIDE */}
          <div className="d-flex align-items-center gap-3 ms-auto">

            {/* TEXT LINKS */}
            <div className="nav-text-links">
              <Link to="/products">Products</Link>
              <Link to="/categories">Categories</Link>
            </div>

            {/* ICON GROUP */}
            <div className="icon-group">

              {/* LOGIN / PROFILE */}
              {!isLoggedIn ? (
                <Link className="icon-btn" to="/login" title="Login">
                  <IoIosPerson size={22} />
                </Link>
              ) : (
                <>
                  <Link className="icon-btn" to="/profile" title="Profile">
                    <IoIosPerson size={22} />
                  </Link>
                  <button className="logout-btn" onClick={handleLogout} title="Logout">
                    <MdLogout size={20} />
                  </button>
                </>
              )}

              {/* CART */}
              <Link className="icon-btn" to="/cart" title="Cart">
                <MdShoppingCart size={22} />
                <span className="cart-badge">{cartCount}</span>
              </Link>

              {/* DARK MODE */}
              <button className="icon-btn" onClick={() => setDarkMode(!darkMode)} title="Toggle dark mode">
                {darkMode ? <MdLightMode size={22} /> : <MdDarkMode size={22} />}
              </button>

            </div>
          </div>

        </div>
      </nav>
    </>
  )
}