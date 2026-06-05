const express = require("express");

const authUser = require("../middleware/userMiddleware")

const Workout = require("../models/workoutModel");
const {
  getWorkouts,
  getWorkout,
  createWorkout,
  editWorkout,
  deleteWorkout,
} = require("../controllers/workoutController");

const router = express.Router();

router.use(authUser);

//require controller
// const {getWorkouts} = require("../controllers/workoutController")

//get entire records

router.get("/", getWorkouts);

//get single record

router.get("/:id", getWorkout);

//create record

router.post("/", createWorkout);

//update workout

router.patch("/:id", editWorkout);

//delete workout

router.delete("/:id", deleteWorkout);

module.exports = router;
