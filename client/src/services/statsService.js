import axios from "axios";
import { API_ENDPOINTS } from "../config/api";

export const fetchStats = async (token) => {
  const response = await axios.get(API_ENDPOINTS.stats, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};
