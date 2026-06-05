const mongoose = require("mongoose");

const workoutSchema = mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    reps: {
        type: Number,
        required: true,
    },
    load: {
        type: Number,
        required: true,
    },
    category: {
        type: String,
        enum: ["push", "pull", "legs", "cardio", "core", "other"],
        default: "other",
    },
    notes: {
        type: String,
        default: "",
    },
    user_id: {
        type: String,
        required: true,
    },
}, { timestamps: true });

const Workout = new mongoose.model("Workout", workoutSchema);

module.exports = Workout;