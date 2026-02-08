import { FoodModel } from "../Models/foodModel.js";
import fs from "fs";

// add food item

export const addFood = async (req, res) => {
  try {
    let image_filename = `${req?.file?.filename}`;
    const food = new FoodModel({
      name: req.body.name,
      description: req.body.description,
      price: req.body.price,
      category: req.body.category,
      image: image_filename,
    });

    await food.save();

    res.json({
      success: true,
      food,
      message: "Food Added",
    });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: "Error",
    });
  }
};

// all food list
export const listFood = async (req, res) => {
  try {
    const foods = await FoodModel.find({});
    res.json({
      success: true,
      foods,
    });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: "Error",
    });
  }
};

// remove food item
export const removeFood = async (req, res) => {
  try {
    const food = await FoodModel.findById(req.body.id);
    fs.unlink(`Uploads/${food.image}`, () => {});
    await FoodModel.findByIdAndDelete(req.body.id);
    res.json({
      success: true,
      message: "Food Removed",
    });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: "Error",
    });
  }
};
