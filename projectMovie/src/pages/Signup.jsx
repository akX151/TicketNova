import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import BlurCircle from "../components/BlurCircle";

const Signup = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    // Save user data in localStorage
    localStorage.setItem("user", JSON.stringify(form));
    localStorage.setItem("isLoggedIn", true);
    navigate("/profile"); // redirect after signup
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <BlurCircle top="100px" left="0" />
      <BlurCircle bottom="100px" right="0" />
      <form
        onSubmit={handleSignup}
        className="bg-purple-950 p-8 rounded-2xl shadow-lg w-full max-w-md transition-all duration-300 hover:shadow-2xl"
      >
        <h2 className="text-3xl font-semibold text-center mb-6">
          Create Account
        </h2>

        <input
          type="text"
          placeholder="Full Name"
          className="w-full p-3 mb-4 border border-white rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />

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
          className="w-full p-3 mb-6 border border-white rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />

        <button
          type="submit"
          className="w-full bg-primary-dull text-white py-3 rounded-lg hover:bg-primary transition-all duration-300 transform hover:scale-[1.02] active:scale-95"
        >
          Sign Up
        </button>

        <p className="text-center mt-4 text-white">
          Already have an account?{" "}
          <span
            className="text-primary hover:underline cursor-pointer"
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
};

export default Signup;
