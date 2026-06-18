const Message = require("../models/message");
const chatService = require("../services/chatService");

let pendingClients = [];
const sendMessage = async (req, res) => {
  const { sender, reciever, text } = req.body;
  if (!sender || !reciever || !text) {
    return res.status(400).json({ error: "Missing Fields" });
  }
  try {
    const newMessage = await chatService.sendMessage(sender, reciever, text);

    // Notify all pending long polling clients
    pendingClients.forEach((client) => {
      clearTimeout(client.timeoutId);
      if (newMessage.timestamp > client.since) {
        client.res.status(200).json([newMessage]);
      } else {
        client.res.status(200).json([]);
      }
    });
    pendingClients = [];

    return res.status(200).json(newMessage);
  } catch (error) {
    return res.status(500).json({ error: "Internal Server Error" });
  }
};

const getMessagesShort = async (req, res) => {
  const since = parseInt(req.query.since) || 0;
  try {
    const messages = await chatService.getMessagesSince(since);
    return res.status(200).json(messages);
  } catch (error) {
    return res.status(500).json({ error: "Internal server error" });
  }
};
const getMessagesLong = async (req, res) => {
  const since = parseInt(req.query.since) || 0;
  try {
    const newMessages = await chatService.getMessagesSince(since);
    if (newMessages.length > 0) {
      return res.status(200).json(newMessages);
    }

    const client = { since, res };
    pendingClients.push(client);

    const timeoutId = setTimeout(() => {
      const index = pendingClients.indexOf(client);
      if (index !== -1) {
        pendingClients.splice(index, 1);
        res.status(200).json([]);
      }
    }, 30000); // 30 seconds timeout

    client.timeoutId = timeoutId;
  } catch (error) {
    return res.status(500).json({ error: "Internal Server Error" });
  }
};

module.exports = {
  sendMessage,
  getMessagesShort,
  getMessagesLong,
};
