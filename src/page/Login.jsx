import React from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.jpg";
import supabase from "../config/supabase_client";

function Login({ setToken }) {
  const navigate = useNavigate();
  const [formData, setFormData] = React.useState({
    email: "",
    password: "",
  });

  function handleChange(e) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      console.log("Form submitted with data:", formData);

      const { data, error } = await supabase.auth.signInWithPassword({
        email: formData["email"],
        password: formData["password"],
      });

      if (error) throw error;

      console.log(data);
      setToken(data);
      navigate("/profile");
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <main id="login_main">
      <form onSubmit={handleSubmit}>
        <div id="login_header">
          <img src={logo} alt="" />
          <h2>Welcome back 👋!</h2>
        </div>

        <div id="login_box">
          <input
            onChange={handleChange}
            type="email"
            placeholder="Email"
            name="email"
          />
          <input
            onChange={handleChange}
            type="password"
            placeholder="Password"
            name="password"
          />
          <span>
            Don't have an account? <a href="/signup">Sign up</a>
          </span>
          <button type="submit">Login</button>
        </div>
      </form>
    </main>
  );
}

export default Login;
