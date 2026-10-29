import Course from "../models/courseModel.js";

// add subject
export const addSubject = async (req, res) => {
  const { courseName, courseCode, description, teacher } = req.body;

  if (!courseName || !courseCode || !teacher) {
    return res.status(400).json({
      message: "Course name, course code and teacher are required",
    });
  }

  try {
    const existingCourse = await Course.findOne({ courseCode });

    if (existingCourse) {
      return res.status(400).json({
        message: "Course code already exists",
      });
    }

    const newCourse = new Course({
      courseName,
      courseCode,
      description,
      teacher,
    });

    await newCourse.save();

    res.status(201).json({
      message: "Subject added successfully",
      course: newCourse,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error adding subject",
    });
  }
};
// update subject
export const updateSubject = async (req, res) => {
  const { subjectId, courseName, courseCode, description } = req.body;

  if (!subjectId) {
    return res.status(400).json({
      message: "Subject ID is required",
    });
  }

  try {
    const updatedSubject = await Course.findByIdAndUpdate(
      subjectId,
      { courseName, courseCode, description },
      { new: true, runValidators: true },
    );

    if (!updatedSubject) {
      return res.status(404).json({
        message: "Subject not found",
      });
    }

    res.status(200).json({
      message: "Subject updated successfully",
      course: updatedSubject,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Error updating subject",
    });
  }
};
// delete subject
export const deleteSubject = async (req, res) => {
  const { subjectId } = req.body;

  if (!subjectId) {
    return res.status(400).json({
      message: "Subject ID is required",
    });
  }

  try {
    const deletedSubject = await Course.findByIdAndDelete(subjectId);

    if (!deletedSubject) {
      return res.status(404).json({
        message: "Subject not found",
      });
    }

    res.status(200).json({
      message: "Subject deleted successfully",
      course: deletedSubject,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Error deleting subject",
    });
  }
};
