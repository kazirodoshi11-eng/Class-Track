import express from "express";
import {
  addSubject,
  updateSubject,
  deleteSubject,
  getAllSubjects,
  getSingleSubject,
} from "../controller/courseController.js";

const courseRouter = express.Router();

// add subject
courseRouter.post("/add-subject", addSubject);

// update subject
courseRouter.patch("/update-subject", updateSubject);

// delete subject
courseRouter.delete("/delete-subject", deleteSubject);

// get all subjects
courseRouter.get("/all-subjects", getAllSubjects);

// get single subject
courseRouter.get("/:subjectId", getSingleSubject);

export default courseRouter;
