// eslint-disable-next-line no-unused-vars
import React, { useContext, useEffect, useState } from "react";
import "./MyOrder.css";
import axios from "axios";
import { StoreContext } from "../../context/StoreContext";
import { assets } from "../../assets/assets";

// ✅ API base URL from env
const API_URL = import.meta.env.VITE_API_URL;

const MyOrder = () => {
  const [data, setData] = useState([]);
  const { user } = useContext(StoreContext);

  const getOrders = async () => {
    try {
      const response = await axios.post(
        `${API_URL}/api/order/userorders`,
        {},
        {
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        }
      );
      setData(response.data.orders);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (user?._id) {
      getOrders();
    }
  }, [user?._id]);

  return (
    <div className="my-orders">
      <h2>My Orders</h2>
      <div className="container">
        {data.map((order, index) => (
          <div className="my-orders-order" key={index}>
            <img src={assets.parcel_icon} alt="parcel_icon" />
            <p>
              {order.items.map((item, idx) =>
                idx === order.items.length - 1
                  ? `${item.name} x ${item.quantity}`
                  : `${item.name} x ${item.quantity}, `
              )}
            </p>
            <p>${order.amount}.00</p>
            <p>Items : {order.items.length}</p>
            <p>
              <span>&#x25cf;</span> <b>{order.status}</b>
            </p>
            <button onClick={getOrders}>Track Order</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyOrder;
