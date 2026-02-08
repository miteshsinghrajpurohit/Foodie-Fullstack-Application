import React from "react";
import "./Navbar.css";
import { assets } from "../../assets/assets";
import { FaUser } from "react-icons/fa";

const Navbar = () => {
  return (
    <div className="navbar">
     <div>
     <h2 className="logo">Foodie</h2>
     <h4 className="admin-panel">Admin Panel</h4>
     </div>
     <FaUser className="profile" size={50} />
      {/* <img src={assets.profile_image} alt="profile-img" className="profile" /> */}
    </div>
  );
};

export default Navbar;
