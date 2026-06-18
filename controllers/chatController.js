const Message = require("../models/message");
const chatService = require("../services/chatService");
const sendMessage = async (req, res) => {
  const { sender, reciever, text } = req.body;
  if (!sender || !reciever || !text) {
    return res.status(400).json({ error: "Missing Fields" });
  }
  try {
    const newMessage = await chatService.sendMessage(sender, reciever, text);
    return res.status(200).json(newMessage);
  } catch (error) {
    return res.status(500).json({ error: "Internal Server Error" });
  }
};

module.exports = {
  sendMessage,
};
