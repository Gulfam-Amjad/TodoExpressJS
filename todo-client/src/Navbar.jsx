// Navbar.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav style={{ padding: "10px", background: "#eee" }}>
      <Link to="/signup" style={{ marginRight: "10px" }}>Signup</Link>
      <Link to="/login" style={{ marginRight: "10px" }}>Login</Link>
      <Link to="/todo" style={{ marginRight: "10px" }}>Todo</Link>

      {localStorage.getItem("token") && (
        <button onClick={handleLogout} style={{ marginLeft: "10px" }}>
          Logout
        </button>
      )}
    </nav>
  );
}

export default Navbar;
