export const EXERCISE_CATEGORIES = [
  { value: "push", label: "Push", color: "#e74c3c" },
  { value: "pull", label: "Pull", color: "#3498db" },
  { value: "legs", label: "Legs", color: "#9b59b6" },
  { value: "cardio", label: "Cardio", color: "#f39c12" },
  { value: "core", label: "Core", color: "#1abc9c" },
  { value: "other", label: "Other", color: "#95a5a6" },
];

export const getCategoryLabel = (value) =>
  EXERCISE_CATEGORIES.find((c) => c.value === value)?.label || "Other";

export const getCategoryColor = (value) =>
  EXERCISE_CATEGORIES.find((c) => c.value === value)?.color || "#95a5a6";
