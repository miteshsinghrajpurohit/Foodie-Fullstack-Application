import React, { useContext, useEffect, useState } from "react";
import "./PlaceOrder.css";
import { StoreContext } from "../../context/StoreContext";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

// ✅ API base URL from env
const API_URL = import.meta.env.VITE_API_URL;

const PlaceOrder = () => {
  const { getTotalCartAmount, food_list, cartItems, user } =
    useContext(StoreContext);
  const navigate = useNavigate();

  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
  });

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const placeOrder = async (e) => {
    e.preventDefault();

    try {
      const orderItems = [];

      food_list.forEach((item) => {
        if (cartItems[item._id] > 0) {
          orderItems.push({
            ...item,
            quantity: cartItems[item._id],
          });
        }
      });

      const orderData = {
        address: data,
        items: orderItems,
        amount: getTotalCartAmount() + 2,
      };

      const response = await axios.post(
        `${API_URL}/api/order/place`,
        orderData,
        {
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        }
      );

      if (response.data.success) {
        const { session_url } = response.data;
        window.location.replace(session_url);
      } else {
        toast.error("Order failed. Please try again.");
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong while placing order.");
    }
  };

  useEffect(() => {
    if (!user?._id) {
      toast.error("Please log in to continue with your order.");
      navigate("/cart");
    } else if (getTotalCartAmount() === 0) {
      toast.warn("Your cart is empty! Please add items before proceeding.");
      navigate("/");
    }
  }, [user?._id, getTotalCartAmount, navigate]);

  return (
    <form className="place-order" onSubmit={placeOrder}>
      <div className="place-order-left">
        <p className="title">Delivery Information</p>

        <div className="multi-fields">
          <input
            name="firstName"
            value={data.firstName}
            onChange={handleOnChange}
            type="text"
            placeholder="First name"
            required
          />
          <input
            name="lastName"
            value={data.lastName}
            onChange={handleOnChange}
            type="text"
            placeholder="Last name"
            required
          />
        </div>

        <input
          name="email"
          value={data.email}
          onChange={handleOnChange}
          type="email"
          placeholder="Email address"
          required
        />

        <input
          name="street"
          value={data.street}
          onChange={handleOnChange}
          type="text"
          placeholder="Street"
          required
        />

        <div className="multi-fields">
          <input
            name="city"
            value={data.city}
            onChange={handleOnChange}
            type="text"
            placeholder="City"
            required
          />
          <input
            name="state"
            value={data.state}
            onChange={handleOnChange}
            type="text"
            placeholder="State"
            required
          />
        </div>

        <div className="multi-fields">
          <input
            name="zipcode"
            value={data.zipcode}
            onChange={handleOnChange}
            type="text"
            placeholder="Zip code"
            required
          />
          <input
            name="country"
            value={data.country}
            onChange={handleOnChange}
            type="text"
            placeholder="Country"
            required
          />
        </div>

        <input
          name="phone"
          value={data.phone}
          onChange={handleOnChange}
          type="text"
          placeholder="Phone"
          required
        />
      </div>

      <div className="place-order-right">
        <div className="cart-total">
          <h2>Cart Total</h2>
          <div>
            <div className="cart-total-details">
              <p>Subtotal</p>
              <p>${getTotalCartAmount()}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <p>Delivery Fee</p>
              <p>${getTotalCartAmount() === 0 ? 0 : 2}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <b>Total</b>
              <b>
                $
                {getTotalCartAmount() === 0
                  ? 0
                  : getTotalCartAmount() + 2}
              </b>
            </div>
          </div>

          <button type="submit">Proceed To Payment</button>
        </div>
      </div>
    </form>
  );
};

export default PlaceOrder;
