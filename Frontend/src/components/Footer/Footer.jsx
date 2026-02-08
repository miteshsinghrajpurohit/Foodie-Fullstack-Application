import React from "react";
import "./Footer.css";
import { assets } from "../../assets/assets";

const Footer = () => {
  return (
    <div className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-content-left">
          <h2 className="logo">Foodie</h2>
          <p>customers place orders directly through your website. They go over the menu and choose the items they want to order. After making their selection and paying for it, the consumer can either have their food delivered to a certain place or pick it up themselves.</p>
          <div className="footer-social-icons">
            <img src={assets.facebook_icon} alt="facebook_icon" />
            <img src={assets.linkedin_icon} alt="linkedin_icon" />
            <img src={assets.twitter_icon} alt="twitter_icon" />
          </div>
        </div>
        <div className="footer-content-center">
          <h2>Company</h2>
          <ul>
            <li>Home</li>
            <li>About Us</li>
            <li>Delevery</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
        <div className="footer-content-right">
          <h2>Get In Touch</h2>
          <ul>
            <li>7777959765</li>
            <li>nihalsoni3122002@gmail.com</li>
          </ul>
        </div>
      </div>
      <hr />
      <p className="footer-copyright">
        copyright 2024 © Foodie.com - All Right Reserved
      </p>
    </div>
  );
};

export default Footer;
