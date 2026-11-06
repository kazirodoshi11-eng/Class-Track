import express from "express";
import {
  registerUser,
  loginUser,
  logoutUser,
  updateProfile,
} from "../controller/authController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";
const authRouter = express.Router();

authRouter.post("/registration", registerUser);
authRouter.post("/login", loginUser);
authRouter.post("/logout", logoutUser);
// update profile
authRouter.patch("/update-profile", verifyToken, updateProfile);
export default authRouter;

// Protected test route
authRouter.get("/profile", verifyToken, (req, res) => {
  res.status(200).json({
    message: "You are authenticated",
    user: req.user,
  });
});

// Teacher only route
authRouter.get(
  "/teacher-dashboard",
  verifyToken,
  authorizeRoles("teacher"),
  (req, res) => {
    res.status(200).json({
      message: "Welcome to Teacher Dashboard",
    });
  },
);

// Student only route
authRouter.get(
  "/student-dashboard",
  verifyToken,
  authorizeRoles("student"),
  (req, res) => {
    res.status(200).json({
      message: "Welcome to Student Dashboard",
    });
  },
);
