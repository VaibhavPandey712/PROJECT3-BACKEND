import express from "express";
import authMiddleware from "../middlewares/auth.middleware.js";
import multer from "multer"
import postModel from "../models/post.model.js";
import generateCaption from "../services/ai.service.js";
import uploadFile from "../services/storage.service.js";
import { v4 as uuidv4 } from "uuid";

const router=express.Router();

const upload=multer({memoryStorage:multer.memoryStorage()})

async function createPostController(req,res){
    const file=req.file;
    console.log(file)
    const base64Image=new Buffer.from(file.buffer).toString('base64');

    const caption=await generateCaption(base64Image);

    const result=await uploadFile(file.buffer,`${uuidv4()}`);

    const post=await postModel.create({
        caption:caption,
        imageUrl:result.url,
        user:req.user._id
    })

    res.json({
        message:"Post created successfully",
        post: post
    })

    console.log(caption);
}

router.post("/",authMiddleware,upload.single("image"),createPostController);

router.get("/mypost", authMiddleware, async (req, res) => {
  try {
    const posts = await postModel.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: "Error fetching posts" });
  }
});

export default router;
