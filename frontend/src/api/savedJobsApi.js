import axios from "axios";
import { API_BASE_URL } from "./config";

const API_URL = `${API_BASE_URL}/api/saved-jobs`;

// Toggle save/unsave a job (student only)
export const toggleSaveJob = async (token, jobId) => {
  const response = await axios.post(`${API_URL}/${jobId}`, {}, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

// Get all saved jobs for the current student
export const getSavedJobs = async (token) => {
  const response = await axios.get(API_URL, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

// Check if a specific job is saved
export const checkIfSaved = async (token, jobId) => {
  const response = await axios.get(`${API_URL}/check/${jobId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};
