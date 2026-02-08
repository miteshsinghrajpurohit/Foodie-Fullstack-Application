import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Messages.css";

// ✅ API base URL from env
const API_URL = import.meta.env.VITE_API_URL;

const Messages = () => {
  const [messages, setMessages] = useState([]);

  const getAllMessages = async () => {
    try {
      const response = await axios(
        `${API_URL}/api/message/get-message`,
        {
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        }
      );
      setMessages(response.data.allMessage);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAllMessages();
  }, []);

  return (
    <>
      {messages.length < 1 ? (
        <p>No messages available</p>
      ) : (
        <div className="messages-container">
          {messages.map((item) => (
            <div key={item._id} className="message">
              <p className="message-name">Name : {item.name}</p>
              <p className="message-email">Email : {item.email}</p>
              <p className="message-content">Message : {item.message}</p>
            </div>
          ))}
        </div>
      )}
    </>
  );
};

export default Messages;
