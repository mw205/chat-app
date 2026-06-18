const { Router } = require("express");
const router = Router();
const chatController = require("../controllers/chatController");
router.post("/message", chatController.sendMessage);

router.get("/messages", chatController.getMessagesShort);
router.get("/messages/long", chatController.getMessagesLong);
module.exports = router;
