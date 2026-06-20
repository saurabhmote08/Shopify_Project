// import { useEffect, useState } from "react";

// function Api() {

//   const [data, setData] = useState([]);

//   async function fetchData() {
//     console.log("data fetch...");

//     const response = await fetch("http://localhost:3000/loginuser");
//     const result = await response.json();

//     setData(result);
//   }

//   useEffect(() => {
//     fetchData();
//   }, []);

//   return (
//     <>
//       <h1>This is Shopify</h1>

//       <div className="d-flex flex-wrap">
//         {data.map((v, i) => {
//           return (
//             <div className="card m-2" style={{ width: "500px" }}>
//               <h1>{v.name}</h1>
//               <p>{v.email}</p>
//               <p>{v.users}</p>
//             </div>
//           );
//         })}
//       </div>
//     </>
//   );
// }

// export default Api;








import { useEffect, useState } from "react";

function Api() {

  const [data, setData] = useState([]);

  async function fetchData() {
    const response = await fetch("http://localhost:3000/loginuser");
    const result = await response.json();
    setData(result);
  }

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #dbeafe, #f0f9ff)",
        padding: "40px"
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "40px",
          color: "#1e3a8a",
          fontWeight: "bold"
        }}
      >
        User Data
      </h1>

      <div className="container">
        <div className="row">

          {data.map((v, i) => (
            <div className="col-md-6 col-lg-4 mb-4" key={i}>

              {/* GRADIENT CARD */}
              <div
                className="card shadow-lg"
                style={{
                  borderRadius: "15px",
                  border: "none",
                  background: "linear-gradient(135deg, #ffffff, #e0f2fe)",
                  padding: "20px",
                  transition: "0.3s"
                }}
              >

                <h4 style={{ color: "#1e40af", fontWeight: "bold" }}>
                  {v.name}
                </h4>

                <p style={{ color: "#374151", marginBottom: "5px" }}>
                  📧 {v.email}
                </p>

                <p style={{ color: "#6b7280" }}>
                  👤 {v.users}
                </p>

                {/* Modern Button */}
                <button
                  style={{
                    marginTop: "10px",
                    border: "none",
                    borderRadius: "8px",
                    padding: "8px",
                    background: "linear-gradient(135deg, #2563eb, #3b82f6)",
                    color: "#fff",
                    fontWeight: "bold"
                  }}
                >
                  View Profile
                </button>

              </div>

            </div>
          ))}

        </div>
      </div>
    </div>
  );
}

export default Api;


