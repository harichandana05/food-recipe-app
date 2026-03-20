const express = require("express");
const router = express.Router();
const verifyToken = require("../Middleware/middleware");

const {
  searchUsers,
  getRecentChats,
  getMessages,
  sendMessage,
  getUserById
} = require("../controllers/ChatController");

// The endpoints start from /auth/chat
router.get("/users/recent", verifyToken, getRecentChats);
router.get("/users/search", verifyToken, searchUsers);
router.get("/users/:id", verifyToken, getUserById);
router.get("/:friendId", verifyToken, getMessages);
router.post("/send", verifyToken, sendMessage);

module.exports = router;
