import { useEffect, useState } from "react";
import { useAuthContext } from "../../Hooks/useAuthContext";
import { fetchStats } from "../../services/statsService";
import Card from "../../Components/common/Card";
import LoadingSpinner from "../../Components/common/LoadingSpinner";
import { formatVolume } from "../../utils/formatters";
import "./Profile.css";

const Profile = () => {
  const { user } = useAuthContext();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      if (!user) return;
      try {
        const data = await fetchStats(user.token);
        setStats(data);
      } catch (err) {
        console.error("Profile stats error:", err.message);
      } finally {
        setLoading(false);
      }
    };
    loadStats();
  }, [user]);

  if (loading) return <LoadingSpinner message="Loading profile..." />;

  return (
    <section className="profile">
      <div className="profile__header">
        <div className="profile__avatar">
          {user.email.charAt(0).toUpperCase()}
        </div>
        <div>
          <h1>{user.email}</h1>
          <p className="profile__role">WorkBuddy Member</p>
        </div>
      </div>

      <div className="profile__section">
        <h2>Your Stats</h2>
        <div className="profile__cards">
          <Card
            title="Workouts Logged"
            value={stats?.totalWorkouts || 0}
          />
          <Card
            title="Total Volume"
            value={formatVolume(stats?.totalVolume || 0)}
          />
          <Card
            title="Total Reps"
            value={(stats?.totalReps || 0).toLocaleString()}
          />
        </div>
      </div>

      <div className="profile__section">
        <h2>About WorkBuddy</h2>
        <p className="profile__about">
          WorkBuddy helps you track strength training sessions, monitor volume
          over time, and stay accountable to your fitness goals. Log exercises
          with reps, load, and category tags to build a complete training history.
        </p>
      </div>
    </section>
  );
};

export default Profile;
