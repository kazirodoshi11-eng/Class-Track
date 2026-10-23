# ClassTrack — Academic Class Progress Tracking System

> A responsive web application that helps teachers track syllabus progress and helps students stay updated with class routines, notes, homework, and learning materials.

## Project Overview

ClassTrack is a planned web application for teachers and students. Teachers can update syllabus topics covered in class, manage class routine information. Students can view their assigned courses, completed and remaining topics, course progress, class routines, assigned homework.

## Objectives

- Help teachers record which syllabus topics have been covered.
- Help students identify completed and remaining topics.
- Display course progress as a percentage.
- Keep class routine information accessible.
- Let teachers share text and assigned homework.
- Provide a responsive interface for laptop and mobile screens.

## User Roles

### Teacher

- Log in securely.
- View assigned courses.
- Mark syllabus topics as completed and record the class date.
- View class routines.
- Create and save text notes.
- Add homework and deadlines.
- View course progress.

### Student

- Log in securely.
- View enrolled courses.
- See completed and remaining syllabus topics.
- View course progress.
- Check class routines.
- Read class notes and homework.

## Planned Pages

| Page                   | Purpose                                                                                       |
| ---------------------- | --------------------------------------------------------------------------------------------- |
| Home Page              | Introduces ClassTrack and provides a login link.                                              |
| Login Page             | Authenticates teachers and students.                                                          |
| Teacher Dashboard      | Shows assigned courses, progress, routine summaries, and recent updates.                      |
| Teacher Course Details | Lets teachers update topics, dates, notes, homework, routine information, and learning files. |
| Student Dashboard      | Shows enrolled courses, progress, upcoming classes, and recent updates.                       |
| Student Course Details | Shows syllabus progress, class dates, notes, homework, routine.                               |

Logout will be an action from the dashboard/menu, not a separate page.

## Main Features

- Login and logout
- Teacher/student role-based access
- Course list and course assignments
- Syllabus topic checklist
- Topic completion dates
- Course progress percentage
- Class routine
- Text-based class notes
- Homework and deadlines
- Responsive Blue-White interface

## Technology Stack — MERN

- **MongoDB** — database for users, courses, topics, routines, notes, and homework
- **Express.js** — backend API and server routes
- **React.js** — frontend pages and interactive dashboards
- **Node.js** — JavaScript runtime for the backend
- **HTML and CSS** — page structure and styling concepts used with React
- **JavaScript** — frontend and backend programming language

## Design Plan

- Modern Blue-White visual style
- Clean dashboard and course cards
- Clear navigation
- Progress bars and topic checklists
- Responsive layout for desktop and mobile
- Readable typography

## One-Month Development Plan

This is a target plan based on approximately one hour of work per day. Since the project is being built while learning MERN, the schedule may need to be adjusted.

| Days  | Planned work                                                                                         |
| ----- | ---------------------------------------------------------------------------------------------------- |
| 1–5   | Planning, tools setup, React project, Home Page, basic CSS, responsive layout                        |
| 6–10  | JavaScript/Node.js/Express basics, MongoDB setup, first API, basic login design                      |
| 11–16 | Authentication foundation, course data, syllabus topics, teacher progress updates, routine and notes |
| 17–21 | Student Dashboard, progress view, homework, file upload/download                                     |
| 22–26 | Connect frontend and backend, authorization, validation, responsive checks, bug fixes                |
| 27–30 | Testing, documentation, screenshots, and presentation preparation                                    |
