
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const RegisterPage = () => {
 const navigate= useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    console.log("Register:", form);
    alert(`User Registered: ${form.name}`);
    // TODO: call registration API
  }
  const handleNavigate=()=>{
    navigate("/login");
  }

  return (
    <div style={{ maxWidth: 420, margin: "30px auto", textAlign: "center" ,backgroundColor:"bisque"}}>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Name" /><br/>
        <input name="email" value={form.email} onChange={handleChange} placeholder="Email" /><br/>
        <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="Password" /><br/>
        <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} placeholder="Confirm Password" /><br/>
        <button type="submit" style={{ marginTop: 10, padding: "8px 14px" }}>Register</button> <br></br>
        <button onClick={handleNavigate}>Move to Login</button>
      </form>
    </div>
  );
};

export default RegisterPage;