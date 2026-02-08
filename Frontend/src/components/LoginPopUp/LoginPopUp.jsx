import React, { useContext, useState } from "react";
import "./LoginPopUp.css";
import { assets } from "../../assets/assets";
import axios from "axios";
import { toast } from "react-toastify";
import { StoreContext } from "../../context/StoreContext";

// ✅ API base URL from env
const API_URL = import.meta.env.VITE_API_URL;

const LoginPopUp = ({ setShowLogin }) => {
  const [currentState, setCurrentState] = useState("Sign Up");
  const { loginUserData } = useContext(StoreContext);

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url =
        currentState === "Sign Up"
          ? `${API_URL}/api/user/register`
          : `${API_URL}/api/user/login`;

      const response = await axios.post(url, data, {
        withCredentials: true,
        headers: { "Content-Type": "application/json" },
      });

      if (response?.data?.success) {
        toast.success(response.data.message);

        // refresh user data after login
        if (currentState === "Login") {
          await loginUserData();
        }

        setShowLogin(false);
      } else {
        toast.error(response?.data?.message || "Operation failed");
      }
    } catch (error) {
      console.log(error);
      toast.error("An error occurred. Please try again.");
    }
  };

  return (
    <div className="Login-popup">
      <form onSubmit={handleSubmit} className="Login-popup-container">
        <div className="Login-popup-title">
          <h2>{currentState}</h2>
          <img
            src={assets.cross_icon}
            alt="cross_icon"
            onClick={() => setShowLogin(false)}
          />
        </div>

        <div className="Login-popup-inputs">
          {currentState === "Sign Up" && (
            <input
              type="text"
              name="name"
              value={data.name}
              onChange={onChangeHandler}
              placeholder="Your name"
              required
            />
          )}

          <input
            type="email"
            name="email"
            value={data.email}
            onChange={onChangeHandler}
            placeholder="Your email"
            required
          />

          <input
            type="password"
            name="password"
            value={data.password}
            onChange={onChangeHandler}
            placeholder="Your password"
            required
          />
        </div>

        <button>
          {currentState === "Sign Up" ? "Create account" : "Login"}
        </button>

        <div className="Login-popup-condition">
          <input type="checkbox" required />
          <p>By continuing, I agree to the terms of use & privacy policy</p>
        </div>

        {currentState === "Login" ? (
          <p>
            Create a new account?{" "}
            <span onClick={() => setCurrentState("Sign Up")}>Click here</span>
          </p>
        ) : (
          <p>
            Already have an account?{" "}
            <span onClick={() => setCurrentState("Login")}>Login here</span>
          </p>
        )}
      </form>
    </div>
  );
};

export default LoginPopUp;
