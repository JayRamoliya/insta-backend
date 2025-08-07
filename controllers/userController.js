const Post = require('../models/Post');
const User = require('../models/User');

exports.getMyProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId).select("-password"); // hide password
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const postCount = await Post.countDocuments({ postedBy: userId });

    res.status(200).json({ 
      user,
      postCount 
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.followUser = async (req, res) => {
  try {
    const userToFollow = await User.findById(req.params.id);
    const currentUser = await User.findById(req.user.id);

    if (!userToFollow || !currentUser) return res.status(404).json({ message: "User not found" });

    if (userToFollow.followers.includes(req.user.id)) {
      return res.status(400).json({ message: "Already following" });
    }

    userToFollow.followers.push(req.user.id);
    currentUser.following.push(req.params.id);

    await userToFollow.save();
    await currentUser.save();

    res.json({ message: "✅ Followed user" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.unfollowUser = async (req, res) => {
  try {
    const userToUnfollow = await User.findById(req.params.id);
    const currentUser = await User.findById(req.user.id);

    if (!userToUnfollow || !currentUser) return res.status(404).json({ message: "User not found" });

    userToUnfollow.followers.pull(req.user.id);
    currentUser.following.pull(req.params.id);

    await userToUnfollow.save();
    await currentUser.save();

    res.json({ message: "🚫 Unfollowed user" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.getUserProfile = async (req, res) => {
  try {
    const userId = req.params.id;
    const user = await User.findById(userId)
      .select('-password')
      .populate('followers', 'username avatar')
      .populate('following', 'username avatar');

    if (!user) return res.status(404).json({ message: "User not found" });
    const postCount = await Post.countDocuments({ postedBy: userId });

    res.status(200).json({ 
      user,
      postCount 
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// exports.suggestUsers = async (req, res) => {
//   try {
//     const currentUser = await User.findById(req.user.id);

//     const users = await User.find({
//       _id: { $ne: req.user.id, $nin: currentUser.following }
//     }).select("username avatar").limit(5);

//     res.json(users);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };



exports.suggestUsers = async (req, res) => {
  try {
    const users = await User.find({
      _id: { $ne: req.user.id } // Exclude current user
    })
    .select("username avatar") // Only return username and avatar
    .limit(20); // Optional: change or remove limit as needed

    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
