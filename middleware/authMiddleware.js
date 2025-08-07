const jwt = require('jsonwebtoken');

const requireLogin = (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace("Bearer ", "");

    if (!token) {
      return res.status(401).json({ message: "❌ Unauthorized: No token" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // decoded = { id: user._id }

    next();
  } catch (err) {
    return res.status(401).json({ message: "❌ Unauthorized: Invalid token" });
  }
};

module.exports = requireLogin;
