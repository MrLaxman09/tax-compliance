const express = require("express");

const router = express.Router();

const {
  protect,
} = require("../middleware/authMiddleware");

const {
  getMessages,
  sendMessage,
} = require("../controllers/chatController");

router.get(
  "/:chatId",
  protect,
  getMessages
);

router.post(
  "/send",
  protect,
  sendMessage
);

module.exports = router;