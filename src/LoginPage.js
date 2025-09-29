
import React, { useState } from "react";

const LoginPage = () => {
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login submit:", form);
    alert(`Logged in with: ${form.email}`);
    // TODO: call login API
  };

  return (
    <div style={{ width: 320, margin: "40px auto", textAlign: "center" , backgroundColor:"lavenderblush" }}>
      {/* internal CSS */}
      <style>{`
        .login-box { padding: 20px; border: 1px solid #ddd; border-radius: 8px; }
        .login-box input { margin: 8px 0; padding: 8px; width: 100%; box-sizing: border-box; }
      `}</style>

      <div className="login-box">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
          />
          <button type="submit" style={{ marginTop: 10, padding: "8px 14px" }}>Login</button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;