import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuthContext } from "../../Hooks/useAuthContext";
import { fetchStats } from "../../services/statsService";
import Card from "../../Components/common/Card";
import VolumeChart from "../../Components/common/VolumeChart";
import LoadingSpinner from "../../Components/common/LoadingSpinner";
import EmptyState from "../../Components/common/EmptyState";
import { formatVolume, formatDate, capitalize } from "../../utils/formatters";
import { getCategoryColor } from "../../constants/exerciseCategories";
import "./Dashboard.css";

const Dashboard = () => {
  const { user } = useAuthContext();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadStats = async () => {
      if (!user) return;
      try {
        const data = await fetchStats(user.token);
        setStats(data);
      } catch (err) {
        setError(err.response?.data?.error || err.message);
      } finally {
        setLoading(false);
      }
    };
    loadStats();
  }, [user]);

  if (loading) return <LoadingSpinner message="Loading your stats..." />;
  if (error) return <div className="dashboard-error">{error}</div>;

  if (!stats || stats.totalWorkouts === 0) {
    return (
      <section className="dashboard">
        <h1>Dashboard</h1>
        <EmptyState
          title="No workouts yet"
          message="Start logging exercises to see your progress here."
          action={<Link to="/" className="dashboard-link">Log your first workout</Link>}
        />
      </section>
    );
  }

  return (
    <section className="dashboard">
      <h1>Dashboard</h1>
      <p className="dashboard__greeting">Welcome back, {user.email}</p>

      <div className="dashboard__cards">
        <Card title="Total Workouts" value={stats.totalWorkouts} accent="#1aac83" />
        <Card title="Total Volume" value={formatVolume(stats.totalVolume)} accent="#3498db" />
        <Card title="Total Reps" value={stats.totalReps.toLocaleString()} accent="#9b59b6" />
        {stats.heaviestLift && (
          <Card
            title="Heaviest Lift"
            value={`${stats.heaviestLift.load} kg`}
            subtitle={stats.heaviestLift.title}
            accent="#e74c3c"
          />
        )}
      </div>

      {stats.volumeHistory && stats.volumeHistory.some((d) => d.volume > 0) && (
        <div className="dashboard__section">
          <h2>Volume — Last 14 Days</h2>
          <VolumeChart data={stats.volumeHistory} />
        </div>
      )}

      {Object.keys(stats.categoryBreakdown).length > 0 && (
        <div className="dashboard__section">
          <h2>Category Breakdown</h2>
          <div className="category-bars">
            {Object.entries(stats.categoryBreakdown).map(([cat, count]) => (
              <div key={cat} className="category-bar">
                <div className="category-bar__header">
                  <span className="category-bar__label">{capitalize(cat)}</span>
                  <span className="category-bar__count">{count}</span>
                </div>
                <div className="category-bar__track">
                  <div
                    className="category-bar__fill"
                    style={{
                      width: `${(count / stats.totalWorkouts) * 100}%`,
                      backgroundColor: getCategoryColor(cat),
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {stats.recentWorkouts.length > 0 && (
        <div className="dashboard__section">
          <h2>Recent Activity</h2>
          <div className="recent-list">
            {stats.recentWorkouts.map((w, i) => (
              <div key={i} className="recent-item">
                <div>
                  <strong>{w.title}</strong>
                  <span className="recent-item__meta">
                    {w.reps} reps &times; {w.load} kg
                  </span>
                </div>
                <span className="recent-item__date">{formatDate(w.createdAt)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default Dashboard;
