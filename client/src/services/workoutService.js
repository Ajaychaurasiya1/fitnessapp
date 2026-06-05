import axios from "axios";
import { API_ENDPOINTS } from "../config/api";

const authHeaders = (token) => ({
  Authorization: `Bearer ${token}`,
  "Content-Type": "application/json",
});

export const fetchWorkouts = async (token) => {
  const response = await axios.get(API_ENDPOINTS.workouts, {
    headers: authHeaders(token),
  });
  return response.data;
};

export const createWorkout = async (token, workout) => {
  const response = await axios.post(API_ENDPOINTS.workouts, workout, {
    headers: authHeaders(token),
  });
  return response.data;
};

export const updateWorkout = async (token, id, workout) => {
  const response = await axios.patch(API_ENDPOINTS.workout(id), workout, {
    headers: authHeaders(token),
  });
  return response.data;
};

export const deleteWorkout = async (token, id) => {
  await axios.delete(API_ENDPOINTS.workout(id), {
    headers: authHeaders(token),
  });
};
