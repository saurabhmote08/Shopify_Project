// import React, { useEffect, useState } from 'react';

// export default function Categories() {
//   const [data,setData]= useState([])

//   useEffect(()=>{
//     const fetchData =async () =>{
//       const res =await fetch("https://dummyjson.com/products/categories")
//       const apiData = await res.json()
//       setData(apiData)
//     }
//     fetchData()
//   },[])
//   return (
//    <>
//     <br />
//     <div className='row'>
//       {
//         data.map((v)=>{
//           return(
//             <div className='col-lg-2'>
//     <div className="card" style={{width: '12rem',height:'8rem',background:'rgb(177, 203, 227)'}}>
//   <div className="card-body">
//     <h6 className="card-title">{v.name}</h6>
//         <a href="#" className="primary">View Products</a>
//   </div>
// </div>
// </div>

//           )
//         })
//       }


// </div>
// <br />



// </>
//   );
// }



import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function Categories() {

  const [data, setData] = useState([])

  // CATEGORY  LIST
  const categoryImages = {
    "beauty": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLmFFQyxQM9jmvvcbK-w1INUkSBNYrqUpOgA&s",
    "fragrances": "https://cdn.riah.ae/storage/upload/images/2024/12/03/674eb51f1b2e1.jpg",
    "furniture": "https://frequip.com/wp-content/uploads/2024/07/Top-Furniture-Shops-in-Noida.jpg",
    "groceries": "https://imageio.forbes.com/specials-images/imageserve/836782690/0x0.jpg?format=jpg&height=900&width=1600&fit=bounds",
    "home-decoration": "https://addresshome.com/cdn/shop/files/surat-3_960x630.jpg?v=1661851755",
    "kitchen-accessories":"https://c.ndtvimg.com/2021-09/uofkgou8_kitchen-appliances650_625x300_17_September_21.jpg",
    "laptops": "https://www.stuff.tv/wp-content/uploads/sites/2/2021/04/Stuff-Best-Laptop-Lead.png?quality=75",
    "mens-shirts": "https://tangystore.in/wp-content/uploads/2022/11/1-2brown-tangy-full-lining-shirt-Copy-scaled.jpg",
    "mens-shoes": "https://thumbs.dreamstime.com/b/dress-shoes-lined-up-against-wooden-wall-multiple-98327052.jpg",
    "mens-watches": "https://www.theluxuryhut.com/_next/image/?url=https%3A%2F%2Fassets.theluxuryhut.com%2Fcms%2Fadmin%2Fupload%2F1711977693top-luxury-men-s-watches-for-spring-2024.jpg&w=3840&q=75",
    "mobile-accessories": "https://miro.medium.com/v2/resize:fit:1200/1*CbnV3YOpGJoCd40ZR0eZTQ.png",
    "motorcycle": "https://global.honda/content/dam/site/global-en/newsroom-new/cq_img/news/2025/11/c251104feng/c251104feng_01.jpg",
    "smartphones": "https://m-cdn.phonearena.com/images/article/64576-wide-two_1200/The-Best-Phones-My-top-picks-tried-and-tested.jpg",
    "skin-care":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_SeR-Gpoarlz3cCspkZl9Jm2VqqFbVmYXSw&s",
    "sports-accessories": "https://media.istockphoto.com/id/1136317339/photo/sports-equipment-on-floor.jpg?s=612x612&w=0&k=20&c=-aI8u_Se89IC-HJZYH724ei5z-bIcSvRW6qUwyMtRyE=",
    "vehicle":"https://www.mbusa.com/content/dam/mb-nafta/us/myco/my23/eqe-suv/all-vehicles/2023-EQE350-SUV-AVP-DR.png",
    "sunglasses": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0dx0pPwmINQ-uND6Rps2GEgdJPvw1jhyciw&s",
    "tablets":"https://cdn.thewirecutter.com/wp-content/media/2025/12/BEST-ANDROID-TABLETS-2048px-00133-2x1-1.jpg?width=2048&quality=75&crop=2:1&auto=webp",
    "tops": "https://i.ebayimg.com/images/g/GiUAAeSwBhJprK18/s-l225.jpg",
    "womens-bags": "https://www.shutterstock.com/image-photo/womens-bag-viewed-top-open-260nw-2680003283.jpg",
    "womens-dresses": "https://littleboxindia.com/cdn/shop/files/Maroon_Faux_Fishbone_Design_Romantic_One-Shoulder_Dress_1024x1024.webp?v=1754570398",
    "womens-jewellery": "https://images.meesho.com/images/products/169820086/pmthi_512.webp?width=360",
    "womens-shoes": "https://rukminim2.flixcart.com/image/480/640/kbxzbm80/shoe/6/t/f/9917-5-dekkin-pink-original-imaft6zpsrnchxe7.jpeg?q=90",
    "womens-watches": "https://www.luxurybazaar.com/grey-market/wp-content/uploads/2024/11/Omega-Womens-Watches-1024x683.jpg"
  }

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("https://dummyjson.com/products/categories")
      const apiData = await res.json()
      setData(apiData)
    }
    fetchData()
  }, [])

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(120deg, #334155, #3b82f6, #7dd3fc)",
        padding: "40px 0"
      }}
    >

      <div className="container">

        {/* <h2 className="container py-5 text-center text-white fw-bold">
        Categories
        </h2> */}

        <div className="container py-5 text-center text-white">
                <h1 className="fw-bold">Categories</h1>
            </div>

        <div className="row">

          {data.map((v, index) => (
            <div className="col-md-4 col-lg-2 mb-4" key={index}>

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

                {/* CATEGORY IMAGE */}
                <img
                  src={categoryImages[v.slug]}
                  alt={v.slug}
                  style={{
                    height: "100px",
                    objectFit: "contain",
                    marginBottom: "10px"
                  }}
                />

                {/* CATEGORY NAME */}
                <h6 style={{ fontWeight: "bold", color: "#1e40af" }}>
                  {v.name || v.slug}
                </h6>

                {/* BUTTON */}
                <Link
                  to={`/category/${v.slug}`}
                  className="btn btn-sm mt-2"
                  style={{
                    background: "linear-gradient(135deg, #2563eb, #3b82f6)",
                    color: "#fff",
                    border: "none",
                    borderRadius: "8px"
                  }}
                >
                  View Products
                </Link>

              </div>

            </div>
          ))}

        </div>

      </div>
    </div>
  )
}



