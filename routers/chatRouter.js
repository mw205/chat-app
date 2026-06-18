const { Router } = require("express");
const router = Router();
const chatController = require("../controllers/chatController");
router.post("/message", chatController.sendMessage);
module.exports = router;
