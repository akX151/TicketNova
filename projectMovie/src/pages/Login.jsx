import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import BlurCircle from "../components/BlurCircle";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (
      savedUser &&
      savedUser.email === form.email &&
      savedUser.password === form.password
    ) {
      localStorage.setItem("isLoggedIn", true);
      navigate("/profile"); // redirect after login
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <BlurCircle top="100px" left="0" />
      <BlurCircle middle="-100px" right="0" />
      <form
        onSubmit={handleLogin}
        className="bg-purple-950 p-8 rounded-2xl shadow-lg w-full max-w-md transition-all duration-300 hover:shadow-2xl"
      >
        <h2 className="text-3xl font-semibold text-center mb-6 text-white">
          Welcome Back 🎊
        </h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 mb-4 border border-white rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-6 border border-white rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-600"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />

        <button type="submit" className="w-full bg-primary-dull text-white py-3 rounded-lg hover:bg-primary transition-all duration-300 transform hover:scale-[1.02] active:scale-95 cursor-pointer">
          Login
        </button>

        <p className="text-center mt-4 text-white">
          Don’t have an account?{" "}
          <span className="text-primary hover:underline cursor-pointer" onClick={() => navigate("/signup")}> Sign Up </span>
        </p>
      </form>
    </div>
  );
};

export default Login;
