import { useEffect, useContext } from "react";
import { useAuthContext } from "../../Hooks/useAuthContext";
import { Data } from "../../Context/WorkoutContext";
import EmptyState from "../common/EmptyState";
import { getCategoryLabel, getCategoryColor } from "../../constants/exerciseCategories";
import "../Records/RecordStyle.css";

const Records = () => {
  const { user } = useAuthContext();
  const { workouts, getWorkouts, deleteWorkout, toggleUpdate } = useContext(Data);

  useEffect(() => {
    if (user) {
      getWorkouts();
    }
  }, [user, getWorkouts]);

  if (!workouts || workouts.length === 0) {
    return (
      <EmptyState
        title="No workouts logged"
        message="Use the form to add your first exercise record."
      />
    );
  }

  return (
    <div className="records">
      <h2 className="records__heading">Your Workouts</h2>
      {workouts.map((item) => (
        <div className="record" key={item._id}>
          <div className="record__header">
            <h3>{item.title}</h3>
            <span
              className="record__badge"
              style={{ backgroundColor: getCategoryColor(item.category) }}
            >
              {getCategoryLabel(item.category)}
            </span>
          </div>
          <div className="record__details">
            <span>{item.reps} reps</span>
            <span>{item.load} kg</span>
            <span className="record__volume">{item.reps * item.load} kg vol</span>
          </div>
          {item.notes && <p className="record__notes">{item.notes}</p>}
          <div className="record__actions">
            <button className="record__btn record__btn--edit" onClick={() => toggleUpdate(item)} title="Edit">
              Edit
            </button>
            <button className="record__btn record__btn--delete" onClick={() => deleteWorkout(item._id)} title="Delete">
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Records;
