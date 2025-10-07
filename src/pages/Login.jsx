import React, { useContext, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";
import { AuthContext } from "../Auth/Authprovider";
function Login() {
  const {login} = useContext(AuthContext);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const navigate = useNavigate();
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", formData);
      //localStorage.setItem("token", res.data.token);
      alert("Login successful!",res);
      login(res.data.user, res.data.token);
      navigate("/");
     
    } catch (err) {
      alert(err.response.data.message);
    }
  };

  return (
    <div className="flex items-center justify-center h-screen">
      <form onSubmit={handleSubmit} className="p-6 border rounded-md shadow-md w-96">
        <h2 className="text-xl font-bold mb-4">Login</h2>
        <input type="email" name="email" placeholder="Email"
          value={formData.email} onChange={handleChange}
          className="w-full border p-2 mb-3" />
        <input type="password" name="password" placeholder="Password"
          value={formData.password} onChange={handleChange}
          className="w-full border p-2 mb-3" />
        <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">Login</button>
      </form>
    </div>
  );
}

export default Login;
