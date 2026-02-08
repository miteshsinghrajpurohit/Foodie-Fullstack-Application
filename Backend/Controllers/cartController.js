import { UserModel } from "../Models/userModel.js";

export const addToCart = async (req, res) => {
  try {
    let userData = await UserModel.findById(req.userId);

    const id = req.body.itemId;
    if (!id) {
      return res.json({
        message: "Item is not defined",
      });
    }

    let cartData = await userData.cartData;
    if (!cartData[id]) {
      cartData[id] = 1;
    } else {
      cartData[id] += 1;
    }

    await UserModel.findByIdAndUpdate(req.userId, {
      cartData,
    });

    res.json({
      message: "Added in cart",
      success: true,
    });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
    });
  }
};

export const removeToCart = async (req, res) => {
  try {
    let userData = await UserModel.findById(req.userId);

    let cartData = await userData.cartData;

    const id = req.body.itemId;
    if (cartData[id] > 0) {
      cartData[id] -= 1;
    }

    await UserModel.findByIdAndUpdate(req.userId, {
      cartData,
    });

    res.json({
      message: "Removed From cart",
      success: true,
    });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
    });
  }
};
export const getCartData = async (req, res) => {
  try {
    let userData = await UserModel.findById(req.userId);
    let cartData = await userData.cartData;

    res.json({
      cartData,
      success: true,
    });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
    });
  }
};
