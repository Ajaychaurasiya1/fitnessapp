import { EXERCISE_TEMPLATES } from "../../constants/exerciseTemplates";
import { getCategoryColor } from "../../constants/exerciseCategories";
import "./ExerciseTemplates.css";

const ExerciseTemplates = ({ onSelect }) => {
  return (
    <div className="templates">
      <p className="templates__label">Quick add:</p>
      <div className="templates__grid">
        {EXERCISE_TEMPLATES.map((template) => (
          <button
            key={template.title}
            type="button"
            className="templates__chip"
            style={{ borderColor: getCategoryColor(template.category) }}
            onClick={() => onSelect(template)}
          >
            {template.title}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ExerciseTemplates;
