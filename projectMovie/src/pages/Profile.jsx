import React from "react";
import { useNavigate } from "react-router-dom";
import BlurCircle from "../components/BlurCircle";

const Profile = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  if (!user) return <p className="text-center mt-20">No user data found.</p>;


  return (
    <div className=" flex flex-col items-center justify-center min-h-screen px-4">

      <BlurCircle top="100" left="0" />
      <BlurCircle middle="100" right="0" />
      
      <div className="bg-purple-700 p-8 rounded-2xl shadow-lg w-full max-w-md text-center">
        <h2 className="text-3xl font-semibold text-white mb-4">Profile</h2>
        <p className="text-lg text-white mb-2"><strong>Name:</strong> {user.name}</p>
        <p className="text-lg text-white mb-6"><strong>Email:</strong> {user.email}</p>
        <button
          onClick={handleLogout}
          className="bg-purple-950 text-white py-3 px-6 rounded-lg hover:bg-purple-600 transition-all duration-300 transform hover:scale-[1.02] active:scale-95 cursor-pointer"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Profile;
