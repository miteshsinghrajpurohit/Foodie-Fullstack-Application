import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      requried: true,
    },
    email: {
      type: String,
      requried: true,
    },
    message: {
      type: String,
      requried: true,
    },
  },
  { timestamps: true }
);

export const Message = mongoose.model("Message", messageSchema);
