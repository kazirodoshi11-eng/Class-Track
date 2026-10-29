import express from "express";
import {
  addSubject,
  updateSubject,
  deleteSubject,
} from "../controller/courseController.js";

const courseRouter = express.Router();

// add subject
courseRouter.post("/add-subject", addSubject);

// update subject
courseRouter.patch("/update-subject", updateSubject);

// delete subject
courseRouter.delete("/delete-subject", deleteSubject);

export default courseRouter;
