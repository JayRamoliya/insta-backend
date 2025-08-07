const Post = require('../models/Post');

exports.createPost = async (req, res) => {
  try {
    const { caption } = req.body;
    const imageUrl = req.file.path;

    const post = await Post.create({
      caption,
      imageUrl,
      postedBy: req.user.id,
    });

    res.status(201).json({ message: "✅ Post created", post });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate('postedBy', 'username avatar')
      .sort({ createdAt: -1 });
      
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getMyPosts = async (req, res) => {
  try {
    const posts = await Post.find({ postedBy: req.user.id })
      .sort({ createdAt: -1 });

    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getPostsByUser = async (req, res) => {
  try {
    const userId = req.params.userId; // e.g., /api/posts/user/123

    const posts = await Post.find({ postedBy: userId })
      .populate('postedBy', 'username avatar')
      .sort({ createdAt: -1 });

    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// 👍 Like post
exports.likePost = async (req, res) => {
  try {
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { $addToSet: { likes: req.user.id } }, // add only if not exists
      { new: true }
    ).populate('postedBy', 'username avatar');

    res.json({ message: 'Liked post', post });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 👎 Unlike post
exports.unlikePost = async (req, res) => {
  try {
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { $pull: { likes: req.user.id } },
      { new: true }
    ).populate('postedBy', 'username avatar');

    res.json({ message: 'Unliked post', post });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.addComment = async (req, res) => {
  try {
    const comment = {
      text: req.body.text,
      commentedBy: req.user.id
    };

    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { $push: { comments: comment } },
      { new: true }
    ).populate('comments.commentedBy', 'username avatar');

    res.json({ message: 'Comment added', post });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) return res.status(404).json({ message: "Post not found" });

    if (post.postedBy.toString() !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    await post.deleteOne();
    res.json({ message: "✅ Post deleted" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
