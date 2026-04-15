import postModel from "../models/post.model.js"
import authMiddleware from "../middlewares/auth.middleware.js"

export async function getMyPosts(req, res) {
  try {
    const posts = await postModel.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: "Error fetching posts" });
  }
}

export default { getMyPosts };
