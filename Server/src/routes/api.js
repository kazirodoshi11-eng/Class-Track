import express from "express";
import authRouter from "./authRouter.js";

const router = express.Router();

router.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Class Tracker API is healthy",
  });
});
router.use("/auth", authRouter);

export default router;
