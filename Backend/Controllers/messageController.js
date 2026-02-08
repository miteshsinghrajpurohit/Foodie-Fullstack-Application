import { Message } from "../Models/messageModel.js";

export const sendMessage = async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.json({
        message:
          "All fields are required. Please ensure that you have filled in your name, email, and message.",
      });
    }

    const newMessage = new Message({
      name,
      email,
      message,
    });

    await newMessage.save();

    res.json({
      success: true,
      message: "Your message has been sent successfully.",
    });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: "Error in sending message.",
    });
  }
};

export const getAllMessages = async (req, res) => {
  try {
    const allMessage = await Message.find();
    res.json({
      allMessage,
    });
  } catch (error) {
    console.log(error);
  }
};
