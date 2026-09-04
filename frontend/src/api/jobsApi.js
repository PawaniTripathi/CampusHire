import axios from "axios";
import { API_BASE_URL } from "./config";

const API_URL = `${API_BASE_URL}/api/jobs`;

// Get all jobs with optional search & filter params
// params: { search, type, location }
export const fetchAllJobs = async (params = {}) => {
  const response = await axios.get(API_URL, { params });
  return response.data;
};

// Get a single job by ID
export const fetchJobById = async (jobId) => {
  const response = await axios.get(`${API_URL}/${jobId}`);
  return response.data;
};

// Create a new job (recruiter only)
export const createJob = async (token, jobData) => {
  const response = await axios.post(API_URL, jobData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

// Update an existing job (recruiter only)
export const updateJob = async (token, jobId, jobData) => {
  const response = await axios.put(`${API_URL}/${jobId}`, jobData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

// Delete a job (recruiter only)
export const deleteJob = async (token, jobId) => {
  const response = await axios.delete(`${API_URL}/${jobId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

// Get jobs posted by the logged-in recruiter
export const fetchRecruiterJobs = async (token) => {
  const response = await axios.get(`${API_URL}/recruiter/my-jobs`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};
