import axios from "axios";
import { API_BASE_URL } from "./config";

const API_URL = `${API_BASE_URL}/api/applications`;

// Apply to a job (student only)
export const applyToJob = async (token, jobId) => {
  const response = await axios.post(`${API_URL}/${jobId}`, {}, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

// Get current student's applications
export const getMyApplications = async (token) => {
  const response = await axios.get(`${API_URL}/my`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

// Get applicants for a specific job (recruiter only)
export const getApplicantsForJob = async (token, jobId) => {
  const response = await axios.get(`${API_URL}/job/${jobId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

// Update an applicant's status (recruiter only)
export const updateApplicationStatus = async (token, applicationId, status) => {
  const response = await axios.put(
    `${API_URL}/${applicationId}/status`,
    { status },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data;
};
