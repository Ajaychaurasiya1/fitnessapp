const Workout = require("../models/workoutModel");

// ================= GET ALL WORKOUTS =================
const getWorkouts = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: "Not authorized" });
    }

    const user_id = req.user._id;

    const workoutData = await Workout.find({ user_id })
      .sort({ createdAt: -1 }); // ✅ FIXED TYPO

    res.status(200).json(workoutData);
  } catch (err) {
    console.error("Get workouts error:", err.message);
    res.status(500).json({ error: err.message });
  }
};

// ================= GET SINGLE WORKOUT =================
const getWorkout = async (req, res) => {
  try {
    const { id } = req.params;

    const workoutData = await Workout.findById(id);

    if (!workoutData) {
      return res.status(404).json({ error: "Workout not found" });
    }

    res.status(200).json(workoutData);
  } catch (err) {
    console.error("Get workout error:", err.message);
    res.status(500).json({ error: err.message });
  }
};

// ================= CREATE WORKOUT =================
const createWorkout = async (req, res) => {
  try {
    const { title, reps, load, category, notes } = req.body;

    if (!title || !reps || !load) {
      return res.status(400).json({ error: "All fields are required" });
    }

    if (!req.user) {
      return res.status(401).json({ error: "Not authorized" });
    }

    const workout = await Workout.create({
      title,
      reps,
      load,
      category: category || "other",
      notes: notes || "",
      user_id: req.user._id,
    });

    res.status(201).json(workout);
  } catch (err) {
    console.error("Create workout error:", err.message);
    res.status(500).json({ error: err.message });
  }
};

// ================= UPDATE WORKOUT =================
const editWorkout = async (req, res) => {
  try {
    const { id } = req.params;

    const workoutData = await Workout.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    );

    if (!workoutData) {
      return res.status(404).json({ error: "Workout not found" });
    }

    res.status(200).json(workoutData);
  } catch (err) {
    console.error("Edit workout error:", err.message);
    res.status(500).json({ error: err.message });
  }
};

// ================= DELETE WORKOUT =================
const deleteWorkout = async (req, res) => {
  try {
    const { id } = req.params;

    const workoutData = await Workout.findByIdAndDelete(id);

    if (!workoutData) {
      return res.status(404).json({ error: "Workout not found" });
    }

    res.status(200).json(workoutData);
  } catch (err) {
    console.error("Delete workout error:", err.message);
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  getWorkouts,
  getWorkout,
  createWorkout,
  editWorkout,
  deleteWorkout,
};
