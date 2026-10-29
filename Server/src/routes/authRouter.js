import express from "express";
import {
  registerUser,
  loginUser,
  logoutUser,
  updateProfile,
} from "../controller/authController.js";

const authRouter = express.Router();

authRouter.post("/registration", registerUser);
authRouter.post("/login", loginUser);
authRouter.post("/logout", logoutUser);
// update profile
authRouter.patch("/update-profile", updateProfile);
export default authRouter;
