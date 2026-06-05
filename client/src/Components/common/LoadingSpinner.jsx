import "./LoadingSpinner.css";

const LoadingSpinner = ({ message = "Loading..." }) => {
  return (
    <div className="loading-spinner">
      <div className="loading-spinner__ring" />
      <p>{message}</p>
    </div>
  );
};

export default LoadingSpinner;
