import { useState } from "react";

function DeleteUser() {

  const [id, setId] = useState("");

  const handleDelete = async () => {

    if (!id) {
      alert("Please enter ID");
      return;
    }

    try {
      const response = await fetch(`http://localhost:3000/users/${id}`, {
        method: "DELETE",
      });

      const result = await response.json();
      console.log("Deleted:", result);
      alert("User deleted successfully");

      setId("");

    } catch (error) {
      console.error("Error deleting:", error);
      alert("Error deleting user");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">

      <div className="card p-4 shadow" style={{ width: "400px" }}>
        
        <h3 className="text-center text-danger mb-3">Delete User</h3>

        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Enter User ID"
            value={id}
            onChange={(e) => setId(e.target.value)}
          />
        </div>

        <button
          onClick={handleDelete}
          className="btn btn-danger w-100"
        >
          Delete User
        </button>

      </div>
    </div>
  );
}

export default DeleteUser;