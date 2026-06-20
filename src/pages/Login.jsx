import { useState } from "react";
export default function LoginRegister() {
  const [isLogin, setIsLogin] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    alert("Login Successful");

    setFormData({
      ...formData,
      email: "",
      password: "",
    });
  };

  const handleRegister = (e) => {
    e.preventDefault();
    alert("Registration Successful");

    setFormData({
      name: "",
      email: "",
      password: "",
    });
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        background: "linear-gradient(135deg, #667eea, #764ba2)",
      }}
    >
      <div
        className="card shadow-lg border-0 p-4"
        style={{
          width: "420px",
          borderRadius: "18px",
        }}
      >
        {/* ✅ Switch Buttons (SPACE ADDED) */}
        <div className="d-flex gap-3 mb-4">
          <button
            className={`btn w-50 ${
              isLogin ? "btn-primary" : "btn-outline-primary"
            }`}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>

          <button
            className={`btn w-50 ${
              !isLogin ? "btn-primary" : "btn-outline-primary"
            }`}
            onClick={() => setIsLogin(false)}
          >
            Register
          </button>
        </div>

        {/* LOGIN */}
        {isLogin ? (
          <form onSubmit={handleLogin} className="d-flex flex-column gap-3">
            <input
              type="email"
              name="email"
              className="form-control form-control-lg"
              placeholder="Enter Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              className="form-control form-control-lg"
              placeholder="Enter Password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <button
              className="btn w-100 text-white"
              style={{
                background: "linear-gradient(135deg, #667eea, #764ba2)",
                border: "none",
                fontWeight: "bold",
              }}
            >
              Login
            </button>
          </form>
        ) : (
          /* REGISTER */
          <form onSubmit={handleRegister} className="d-flex flex-column gap-3">
            <input
              type="text"
              name="name"
              className="form-control form-control-lg"
              placeholder="Enter Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              className="form-control form-control-lg"
              placeholder="Enter Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              className="form-control form-control-lg"
              placeholder="Enter Password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <button
              className="btn w-100 text-white"
              style={{
                background: "linear-gradient(135deg, #667eea, #764ba2)",
                border: "none",
                fontWeight: "bold",
              }}
            >
              Register
            </button>
          </form>
        )}
      </div>
    </div>
  );
}










