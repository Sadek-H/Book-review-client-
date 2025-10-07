import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";

function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/auth/signup", formData)
      .then((res)=>{
        console.log(res);
      })
      alert("Signup successful! Please login.");
      navigate("/login");
    } catch (err) {
      alert(err.response.data.message);
    }
  };

  return (
    <div className="flex items-center justify-center h-screen">
      <form onSubmit={handleSubmit} className="p-6 border rounded-md shadow-md w-96">
        <h2 className="text-xl font-bold mb-4">Sign Up</h2>
        <input type="text" name="name" placeholder="Name"
          value={formData.name} onChange={handleChange}
          className="w-full border p-2 mb-3" />
        <input type="email" name="email" placeholder="Email"
          value={formData.email} onChange={handleChange}
          className="w-full border p-2 mb-3" />
        <input type="password" name="password" placeholder="Password"
          value={formData.password} onChange={handleChange}
          className="w-full border p-2 mb-3" />
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Sign Up</button>
      </form>
    </div>
  );
}

export default Signup;
