// import React from 'react'

// export default function Card({title,price,children,img}) {
//   return (
//     <div>
//       {/* <div className="card" style={{width: '18rem'}}>
//   <img src="..." className="card-img-top" alt="..." />
//   <div className="card-body">
//                   <h5 className="card-title">{ props.title}</h5>
//     <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
//                   <a href="#" className="btn btn-primary">{ props.price}</a>
//   </div>
// </div> */}
          
//           <div className="card" style={{width: '18rem'}}>
//   <img src={img} className="card-img-top" alt="..." />
//   <div className="card-body">
//                   <h5 className="card-title">{ title}</h5>
//                   <p className="card-text">{ children || "This is content ...."}</p>
//                   <a href="#" className="btn btn-primary">${ price}</a>
//   <img
//   src={categoryImages[v]}
//   alt={v}
//   style={{ height: "120px", objectFit: "contain", marginBottom: "10px" }}
// />                
//   </div>
// </div>

//     </div>
//   )
// }







import React from 'react'

export default function Card({ title, price, children, img }) {
  return (
    <div className="card shadow-sm" style={{ width: '18rem' }}>

      {/* IMAGE */}
      <img
        src={img}
        className="card-img-top"
        alt={title}
        style={{ height: "200px", objectFit: "cover" }}
      />

      <div className="card-body">

        {/* TITLE */}
        <h5 className="card-title">{title}</h5>

        {/* DESCRIPTION */}
        <p className="card-text">
          {children || "This is content ...."}
        </p>

        {/* PRICE BUTTON */}
        <button className="btn btn-primary w-100">
          ₹{price}
        </button>

      </div>

    </div>
  )
}