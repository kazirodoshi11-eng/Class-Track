import express from "express";

const router = express.Router();

router.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Class Tracker API is healthy",
  });
});
router.get("/name", (req, res) => {
  res.status(300).json({
    success: true,
    message: "rodoshi",
  });
});

export default router;
