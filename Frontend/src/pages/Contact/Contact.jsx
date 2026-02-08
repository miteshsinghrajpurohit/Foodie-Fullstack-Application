import React, { useState } from "react";
import "./Contact.css";
import axios from "axios";
import { toast } from "react-toastify";

// ✅ API base URL from env
const API_URL = import.meta.env.VITE_API_URL;

const Contact = () => {
  const [data, setData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const onsubmitHandler = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        `${API_URL}/api/message/send-message`,
        data,
        {
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        }
      );

      if (response.data.success) {
        toast.success("Message Sent Successfully");
        setData({
          name: "",
          email: "",
          message: "",
        });
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to send message. Try again.");
    }
  };

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="contact-container">
      <h1 className="contact-title">Contact Us</h1>
      <p className="contact-description">
        We would love to hear from you! Please fill out the form below and we
        will get in touch with you shortly.
      </p>

      <form className="contact-form" onSubmit={onsubmitHandler}>
        <div className="form-group">
          <label>Name</label>
          <input
            name="name"
            value={data.name}
            onChange={handleOnChange}
            type="text"
            required
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            name="email"
            value={data.email}
            onChange={handleOnChange}
            type="email"
            required
          />
        </div>

        <div className="form-group">
          <label>Message</label>
          <textarea
            name="message"
            value={data.message}
            onChange={handleOnChange}
            rows="4"
            required
          />
        </div>

        <button type="submit" className="contact-button">
          Submit
        </button>
      </form>
    </div>
  );
};

export default Contact;
