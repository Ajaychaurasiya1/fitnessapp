require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const workoutRoutes = require("./routes/workoutRoutes");
const userRoutes = require("./routes/userRoutes");
const statsRoutes = require("./routes/statsRoutes");

const app = express();
const port = process.env.PORT || 4000;

connectDB();

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
    res.json({ message: "WorkBuddy API", version: "1.0.0" });
});

app.use("/api/workouts", workoutRoutes);
app.use("/api/user", userRoutes);
app.use("/api/stats", statsRoutes);

app.listen(port, () => {
    console.log(`Server is running at PORT : ${port}`);
});