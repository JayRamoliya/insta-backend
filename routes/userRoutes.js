const express = require('express');
const {
  getMyProfile,
  getUserProfile,
  followUser,
  unfollowUser,
  suggestUsers
} = require('../controllers/userController');
const requireLogin = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/me', requireLogin, getMyProfile);
router.get('/:id', requireLogin, getUserProfile);
router.put('/follow/:id', requireLogin, followUser);
router.put('/unfollow/:id', requireLogin, unfollowUser);
router.get('/suggest/follow', requireLogin, suggestUsers);

module.exports = router;
