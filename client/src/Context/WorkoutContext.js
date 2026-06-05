import { createContext, useState } from "react";
import { useAuthContext } from "../Hooks/useAuthContext";
import {
  fetchWorkouts,
  deleteWorkout as deleteWorkoutApi,
} from "../services/workoutService";

export const Data = createContext();

const WorkoutContext = ({ children }) => {
  const { user } = useAuthContext();

  const [workouts, setWorkouts] = useState(null);

  const getWorkouts = async () => {
    if (!user) return;

    try {
      const data = await fetchWorkouts(user.token);
      setWorkouts(data);
    } catch (error) {
      console.error(
        "Get workouts error:",
        error.response?.data || error.message
      );
    }
  };

  const [form, setForm] = useState({
    title: "",
    reps: "",
    load: "",
    category: "other",
    notes: "",
  });

  const deleteWorkout = async (_id) => {
    if (!user) return;

    try {
      await deleteWorkoutApi(user.token, _id);
      getWorkouts();
    } catch (error) {
      console.error(
        "Delete workout error:",
        error.response?.data || error.message
      );
    }
  };

  const [updateForm, setUpdateForm] = useState({
    _id: null,
    title: "",
    reps: "",
    load: "",
    category: "other",
    notes: "",
  });

  const toggleUpdate = (item) => {
    setUpdateForm({
      _id: item._id,
      title: item.title,
      reps: item.reps,
      load: item.load,
      category: item.category || "other",
      notes: item.notes || "",
    });
  };

  return (
    <Data.Provider
      value={{
        workouts,
        setWorkouts,
        form,
        setForm,
        getWorkouts,
        deleteWorkout,
        toggleUpdate,
        updateForm,
        setUpdateForm,
      }}
    >
      {children}
    </Data.Provider>
  );
};

export default WorkoutContext;
