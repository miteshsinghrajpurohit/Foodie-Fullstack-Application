import React from "react";
import "./Sidebar.css";
import { assets } from "../../assets/assets";
import { NavLink } from "react-router-dom";
import { FaRegMessage } from "react-icons/fa6";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-options">
        <NavLink to={"/add"} className="sidebar-option">
          <img src={assets.add_icon} alt="add_icon" />
          <p>Add Items</p>
        </NavLink>
        <NavLink to={"/list"} className="sidebar-option">
          <img src={assets.order_icon} alt="add_icon" />
          <p>List Items</p>
        </NavLink>
        <NavLink to={"/orders"} className="sidebar-option">
          <img src={assets.order_icon} alt="add_icon" />
          <p>Orders</p>
        </NavLink>
        <NavLink to={"/messages"} className="sidebar-option">
          <FaRegMessage size={27}/>
          <p>Messages</p>
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
