import React, { useContext } from "react";
import { assets } from "../../assets/assets";
import "./FoodItem.css";
import { FaStar, FaRegStar } from "react-icons/fa";
import { StoreContext } from "../../context/StoreContext";

// ✅ API base URL from env (used for images too)
const API_URL = import.meta.env.VITE_API_URL;

const FoodItem = ({ item }) => {
  const { cartItems, addToCart, removeFromCart } = useContext(StoreContext);

  return (
    <div className="food-item">
      <div className="food-item-image-container">
        <img
          src={`${API_URL}/images/${item.image}`}
          alt={item.name}
          className="food-item-image"
        />

        {!cartItems[item?._id] ? (
          <img
            className="add"
            onClick={() => addToCart(item?._id)}
            src={assets.add_icon_white}
            alt="add_icon_white"
          />
        ) : (
          <div className="food-item-counter">
            <img
              onClick={() => removeFromCart(item?._id)}
              src={assets.remove_icon_red}
              alt="remove_icon_red"
            />
            <p>{cartItems[item._id]}</p>
            <img
              onClick={() => addToCart(item?._id)}
              src={assets.add_icon_green}
              alt="add_icon_green"
            />
          </div>
        )}
      </div>

      <div className="food-item-info">
        <div className="food-item-name-rating">
          <p>{item?.name}</p>
          <div className="stars">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaRegStar />
          </div>
        </div>
        <p className="food-item-desc">{item?.description}</p>
        <p className="food-item-price">${item?.price}</p>
      </div>
    </div>
  );
};

export default FoodItem;
