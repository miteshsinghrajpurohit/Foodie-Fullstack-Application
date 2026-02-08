import React, { useEffect, useState } from "react";
import "./List.css";
import axios from "axios";
import { toast } from "react-toastify";

// ✅ API base URL from env
const API_URL = import.meta.env.VITE_API_URL;

const List = () => {
  const [list, setList] = useState([]);

  const getProductDetails = async () => {
    try {
      const response = await axios(`${API_URL}/api/food/list`);
      setList(response?.data?.foods || []);
    } catch (error) {
      console.log(error);
    }
  };

  const handleRemoveItem = async (id) => {
    try {
      const response = await axios.post(
        `${API_URL}/api/food/remove`,
        { id },
        {
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        }
      );

      toast.success(response?.data?.message);
      getProductDetails();
    } catch (error) {
      console.log(error);
      toast.error("Failed to remove item");
    }
  };

  // ✅ Correct hook
  useEffect(() => {
    getProductDetails();
  }, []);

  return (
    <div className="list add flex-col">
      <p>All Foods List</p>

      <div className="list-table">
        <div className="list-table-format title">
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Price</b>
          <b>Action</b>
        </div>

        {list.map((item, index) => (
          <div key={index} className="list-table-format">
            <img
              src={`${API_URL}/images/${item?.image}`}
              alt={item?.name || "Food image"}
            />

            <p>{item?.name}</p>
            <p>{item?.category}</p>
            <p>${item?.price}</p>

            <p
              className="cursor"
              onClick={() => handleRemoveItem(item?._id)}
            >
              X
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default List;
