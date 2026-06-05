import "./EmptyState.css";

const EmptyState = ({ title, message, action }) => {
  return (
    <div className="empty-state">
      <div className="empty-state__icon">🏋️</div>
      <h3>{title}</h3>
      <p>{message}</p>
      {action}
    </div>
  );
};

export default EmptyState;
