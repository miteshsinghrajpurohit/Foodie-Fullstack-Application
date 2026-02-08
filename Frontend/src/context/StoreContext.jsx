/* eslint-disable react/prop-types */
import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const StoreContext = createContext(null);

// ✅ API base URL (Docker + Local compatible)
const API_URL = import.meta.env.VITE_API_URL;

const StoreContextProvider = (props) => {
  const [cartItems, setCartItems] = useState({});
  const [user, setUser] = useState({});
  const [food_list, setFoodList] = useState([]);

  const addToCart = async (itemId) => {
    if (!cartItems[itemId]) {
      setCartItems((prev) => ({ ...prev, [itemId]: 1 }));
    } else {
      setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
    }

    if (user._id) {
      await axios.post(
        `${API_URL}/api/cart/add`,
        { itemId },
        {
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        }
      );
    }
  };

  const loginUserData = async () => {
    try {
      const response = await axios(`${API_URL}/api/user/get-user`, {
        withCredentials: true,
        headers: { "Content-Type": "application/json" },
      });
      setUser(response.data.userData);
    } catch (error) {
      console.log(error);
    }
  };

  const getFoodItem = async () => {
    const response = await axios(`${API_URL}/api/food/list`);
    setFoodList(response.data.foods);
  };

  const removeFromCart = async (itemId) => {
    setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));

    if (user._id) {
      await axios.post(
        `${API_URL}/api/cart/remove`,
        { itemId },
        {
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        }
      );
    }
  };

  const loadCartData = async () => {
    try {
      const response = await axios(`${API_URL}/api/cart/get`, {
        withCredentials: true,
        headers: { "Content-Type": "application/json" },
      });
      setCartItems(response.data.cartData);
    } catch (error) {
      console.log(error);
    }
  };

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        const itemInfo = food_list.find((product) => product._id === item);
        if (itemInfo) {
          totalAmount += itemInfo.price * cartItems[item];
        }
      }
    }
    return totalAmount;
  };

  useEffect(() => {
    if (user._id) {
      loginUserData();
      loadCartData();
    }
  }, [user._id]);

  useEffect(() => {
    const loadData = async () => {
      await getFoodItem();
    };
    loadData();
    loginUserData();
  }, []);

  const isCartEmpty = Object.keys(cartItems).length === 0;

  const contextValue = {
    food_list,
    cartItems,
    setCartItems,
    addToCart,
    user,
    loginUserData,
    setUser,
    removeFromCart,
    getTotalCartAmount,
    isCartEmpty,
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
