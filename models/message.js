const mongoose = require("mongoose");
const messageSchema = new mongoose.Schema({
  sender: { type: String, required: true },
  reciever: { type: String, required: true },
  message: { type: String, required: true },
  timestamp: { type: Number, required: Date.now },
});
const Message = mongoose.model("Message", messageSchema);
module.exports = Message;
