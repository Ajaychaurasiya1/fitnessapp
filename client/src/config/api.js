const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:4000";

export const API_ENDPOINTS = {
  workouts: `${API_BASE_URL}/api/workouts`,
  workout: (id) => `${API_BASE_URL}/api/workouts/${id}`,
  login: `${API_BASE_URL}/api/user/login`,
  signup: `${API_BASE_URL}/api/user/signup`,
  stats: `${API_BASE_URL}/api/stats`,
};

export default API_BASE_URL;
