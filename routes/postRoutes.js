const express = require('express');
const { createPost, getAllPosts, getMyPosts, likePost, unlikePost, addComment, deletePost, getPostsByUser } = require('../controllers/postController');
const requireLogin = require('../middleware/authMiddleware');
const multer = require('multer');
const { storage } = require('../config/cloudinary');
const { route } = require('./authRoutes');
const { startConversation, sendMessage, getMessages } = require('../controllers/chatController');

const upload = multer({ storage });
const router = express.Router();

// 🔒 Create new post
router.post('/', requireLogin, upload.single('image'), createPost);

// 🔓 Get all posts (feed)
router.get('/', getAllPosts);

// 🔒 Get my posts
router.get('/me', requireLogin, getMyPosts);


router.put('/:id/like', requireLogin, likePost);
router.put('/:id/unlike', requireLogin, unlikePost);
router.put('/:id/comment', requireLogin, addComment);
router.delete('/:id', requireLogin, deletePost);

router.post('/conversations',requireLogin,startConversation)
router.post('/messages',requireLogin,sendMessage)
router.get('/messages/:conversationId',requireLogin,getMessages)

router.get('/user/:userId', requireLogin,getPostsByUser);


module.exports = router;
