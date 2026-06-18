const mongoose = require("mongoose");
const { recompileSchema } = require("../models/message");
const Message = require("../models/message");
const sendMessage = async (sender, reciever, message) => {
  const newMessage = new Message({
    sender,
    reciever,
    message,
  });
  return await Message.create(newMessage);
};

const getMessagesSince = async (timestamp) => {
  return await Message.find({ timestamp: { $gt: timestamp } });
};
module.exports = { sendMessage, getMessagesSince };
