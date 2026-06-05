import { useContext } from "react";
import { useAuthContext } from "../../Hooks/useAuthContext";
import { Data } from "../../Context/WorkoutContext";
import { createWorkout, updateWorkout as updateWorkoutApi } from "../../services/workoutService";
import { EXERCISE_CATEGORIES } from "../../constants/exerciseCategories";
import Button from "../common/Button";
import ExerciseTemplates from "../workout/ExerciseTemplates";
import "../Form/FormStyle.css";

const Form = () => {
  const { user } = useAuthContext();

  const {
    form,
    setForm,
    setWorkouts,
    getWorkouts,
    updateForm,
    setUpdateForm,
  } = useContext(Data);

  const updateFormField = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const applyTemplate = (template) => {
    setForm({
      title: template.title,
      reps: template.reps,
      load: template.load,
      category: template.category,
      notes: template.notes || "",
    });
  };

  const createWorkoutHandler = async (e) => {
    e.preventDefault();
    if (!user) return;

    try {
      const response = await createWorkout(user.token, form);

      setWorkouts((prev) =>
        prev ? [...prev, response] : [response]
      );

      setForm({ title: "", reps: "", load: "", category: "other", notes: "" });
      getWorkouts();
    } catch (error) {
      console.error(
        "Create workout error:",
        error.response?.data || error.message
      );
    }
  };

  const handleUpdateFieldChange = (e) => {
    const { name, value } = e.target;
    setUpdateForm((prev) => ({ ...prev, [name]: value }));
  };

  const updateWorkoutHandler = async (e) => {
    e.preventDefault();
    if (!user || !updateForm._id) return;

    try {
      const { _id, title, reps, load, category, notes } = updateForm;

      await updateWorkoutApi(user.token, _id, { title, reps, load, category, notes });

      getWorkouts();
      setUpdateForm({ _id: null, title: "", reps: "", load: "", category: "other", notes: "" });
    } catch (error) {
      console.error(
        "Update workout error:",
        error.response?.data || error.message
      );
    }
  };

  const renderFields = (data, onChange) => (
    <>
      <div className="field">
        <label>Exercise:</label>
        <input type="text" name="title" value={data.title} onChange={onChange} placeholder="e.g. Bench Press" />
      </div>

      <div className="field">
        <label>Category:</label>
        <select name="category" value={data.category} onChange={onChange}>
          {EXERCISE_CATEGORIES.map((cat) => (
            <option key={cat.value} value={cat.value}>{cat.label}</option>
          ))}
        </select>
      </div>

      <div className="field-row">
        <div className="field">
          <label>Reps:</label>
          <input type="number" name="reps" value={data.reps} onChange={onChange} min="1" />
        </div>
        <div className="field">
          <label>Load (kg):</label>
          <input type="number" name="load" value={data.load} onChange={onChange} min="0" />
        </div>
      </div>

      <div className="field">
        <label>Notes (optional):</label>
        <textarea name="notes" value={data.notes} onChange={onChange} rows="2" placeholder="How did it feel?" />
      </div>
    </>
  );

  return (
    <div className="forms-container">
      <div className="form">
        <h2>New Workout</h2>
        <ExerciseTemplates onSelect={applyTemplate} />
        <form onSubmit={createWorkoutHandler}>
          {renderFields(form, updateFormField)}
          <Button type="submit" variant="danger">Add Workout</Button>
        </form>
      </div>

      {updateForm._id && (
        <div className="form form--edit">
          <h2>Edit Workout</h2>
          <form onSubmit={updateWorkoutHandler}>
            {renderFields(updateForm, handleUpdateFieldChange)}
            <div className="form__actions">
              <Button type="submit" variant="primary">Save Changes</Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setUpdateForm({ _id: null, title: "", reps: "", load: "", category: "other", notes: "" })}
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default Form;
