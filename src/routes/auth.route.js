import express from "express"
import userModel from "../models/user.model.js"
import jwt from "jsonwebtoken"
import { registerController ,  loginController } from "../controllers/auth.controller.js"

const router = express.Router();


router.post("/register", registerController)

router.post("/login", loginController)

// router.get("/user", async (req, res) => {

//     const { token } = req.cookies;

//     if (!token) {
//         return res.json({
//             message: "Token not received"
//         })
//     }

//     try {

//         const data = jwt.verify(token, process.env.JWT_SECRET)
//         res.json({
//             message: "User is Protected",
//             data: data
//         })

//     } catch (err) {

//         res.json({
//             message: "Error in token"
//         })

//     }

// })

router.get("/logout", (req, res) => {
    res.clearCookie("token")
    res.json({
        message: "User Logged out successfully"
    })
})



export default router;