import React, { useState } from "react";
import { signupUser } from "./authService";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await signupUser(formData);
      alert("Signup successful!");
      navigate("/");
    } catch (error) {
      alert(error.response?.data?.message || "Error occurred");
    }
  };

  return (
  <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
    <div className="card shadow p-4" style={{ width: "400px" }}>
      <h3 className="text-center mb-4">Signup</h3>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <input
            type="text"
            name="name"
            className="form-control"
            placeholder="Enter Name"
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <input
            type="email"
            name="email"
            className="form-control"
            placeholder="Enter Email"
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <input
            type="password"
            name="password"
            className="form-control"
            placeholder="Enter Password"
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="btn btn-success w-100">
          Signup
        </button>
      </form>
    </div>
  </div>
);
};

export default Signup;