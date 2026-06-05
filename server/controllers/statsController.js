const Workout = require("../models/workoutModel");

const getStats = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: "Not authorized" });
    }

    const workouts = await Workout.find({ user_id: req.user._id });

    const totalWorkouts = workouts.length;
    const totalVolume = workouts.reduce(
      (sum, w) => sum + w.reps * w.load,
      0
    );
    const totalReps = workouts.reduce((sum, w) => sum + w.reps, 0);

    const categoryBreakdown = workouts.reduce((acc, w) => {
      const cat = w.category || "other";
      acc[cat] = (acc[cat] || 0) + 1;
      return acc;
    }, {});

    const recentWorkouts = workouts
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5)
      .map((w) => ({
        title: w.title,
        reps: w.reps,
        load: w.load,
        category: w.category,
        createdAt: w.createdAt,
      }));

    const heaviestLift = workouts.reduce(
      (max, w) => (w.load > (max?.load || 0) ? w : max),
      null
    );

    const DAYS = 14;
    const volumeHistory = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = DAYS - 1; i >= 0; i--) {
      const day = new Date(today);
      day.setDate(day.getDate() - i);
      const nextDay = new Date(day);
      nextDay.setDate(nextDay.getDate() + 1);

      const dayWorkouts = workouts.filter((w) => {
        const d = new Date(w.createdAt);
        return d >= day && d < nextDay;
      });

      volumeHistory.push({
        date: day.toISOString().split("T")[0],
        label: day.toLocaleDateString("en-US", { weekday: "short" }),
        volume: dayWorkouts.reduce((sum, w) => sum + w.reps * w.load, 0),
        count: dayWorkouts.length,
      });
    }

    res.status(200).json({
      totalWorkouts,
      totalVolume,
      totalReps,
      categoryBreakdown,
      recentWorkouts,
      volumeHistory,
      heaviestLift: heaviestLift
        ? { title: heaviestLift.title, load: heaviestLift.load }
        : null,
    });
  } catch (err) {
    console.error("Get stats error:", err.message);
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getStats };
