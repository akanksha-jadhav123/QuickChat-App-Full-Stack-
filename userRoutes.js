import express from "express";
import { checkAuth, login, signup, updateProfile } from "../controller/userController";
import { protectRoute } from "../middleware/auth";
import { use } from "react";

const userRouter = express.Router();

userRouter.post("/signup", signup);
userRouter.post("/login", login);
userRouter.put("/update_profile", protectRoute, updateProfile);
userRouter.get("/check", protectRoute, checkAuth);

export default userRouter;