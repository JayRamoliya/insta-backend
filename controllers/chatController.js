const Conversation = require("../models/Conversation");
const Message = require("../models/Message");


// Start a new conversation or reuse existing one
exports.startConversation = async (req, res) => {
  const { userId } = req.body; // receiver
  const existing = await Conversation.findOne({
    participants: { $all: [req.user._id, userId] }
  });

  if (existing) return res.json(existing);

  const conversation = await Conversation.create({
    participants: [req.user._id, userId]
  });

  res.json(conversation);
};


exports.sendMessage = async (req, res) => {
  const { conversationId, text, image } = req.body;

  const message = await Message.create({
    conversation: conversationId,
    sender: req.user._id,
    text,
    image
  });

  // Optionally: Notify receiver, update read status, emit socket event
  res.json(message);
};


exports.getMessages = async (req, res) => {
    console.log(req.params);
    
  const messages = await Message.find({
    conversation: req.params.conversationId
  }).sort('createdAt');

  res.json(messages);
};
