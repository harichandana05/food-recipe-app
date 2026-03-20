const Message = require("../Schema/MessageSchema");
const User = require("../Schema/UserSchema");

// Search for users by exact or partial name
const searchUsers = async (req, res) => {
  try {
    const { keyword } = req.query;
    if (!keyword) return res.status(200).json([]);
    
    // Find users whose name matches keyword (case-insensitive) except self
    const currentUserId = req.token._id;
    const users = await User.find({
      name: { $regex: keyword, $options: "i" },
      _id: { $ne: currentUserId }
    }).select("-password");

    res.status(200).json(users);
  } catch (error) {
    console.error("Error searching users:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Get a list of users we have interacted with recently
const getRecentChats = async (req, res) => {
  try {
    const myId = req.token._id;
    const msgs = await Message.find({
      $or: [{ senderId: myId }, { receiverId: myId }]
    })
    .sort({ createdAt: -1 })
    .populate("senderId", "name _id")
    .populate("receiverId", "name _id");

    const userMap = new Map();
    msgs.forEach(m => {
      const isSenderMe = String(m.senderId._id) === String(myId);
      const otherUser = isSenderMe ? m.receiverId : m.senderId;
      
      if (otherUser && !userMap.has(String(otherUser._id))) {
        userMap.set(String(otherUser._id), { _id: otherUser._id, name: otherUser.name });
      }
    });

    res.status(200).json(Array.from(userMap.values()));
  } catch (error) {
    console.error("Error fetching recent chats:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Fetch chat history between logged-in user and friend
const getMessages = async (req, res) => {
  try {
    const { friendId } = req.params;
    const myId = req.token._id;

    const messages = await Message.find({
      $or: [
        { senderId: myId, receiverId: friendId },
        { senderId: friendId, receiverId: myId },
      ],
    }).sort({ createdAt: 1 });

    res.status(200).json(messages);
  } catch (error) {
    console.error("Error getting messages:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Send a new message
const sendMessage = async (req, res) => {
  try {
    const { receiverId, text } = req.body;
    const senderId = req.token._id;

    if (!receiverId || !text) {
      return res.status(400).json({ error: "Receiver and text are required" });
    }

    const newMessage = await Message.create({
      senderId,
      receiverId,
      text,
    });

    res.status(201).json(newMessage);
  } catch (error) {
    console.error("Error sending message:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Get a single user's detail by ID (useful when jumping from a recipe to chat)
const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id).select("-password");
    if (!user) return res.status(404).json({ error: "User not found" });
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = {
  searchUsers,
  getRecentChats,
  getMessages,
  sendMessage,
  getUserById
};
