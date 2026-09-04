import axios from "axios";
import { API_BASE_URL } from "./config";

const API_URL = `${API_BASE_URL}/api/auth`;

// Login — returns { token, user }
export const loginUser = async (email, password) => {
  const response = await axios.post(`${API_URL}/login`, { email, password });
  return response.data;
};

// Signup — returns { token, user }
export const signupUser = async (name, email, password, role, company) => {
  const response = await axios.post(`${API_URL}/signup`, {
    name,
    email,
    password,
    role,
    company,
  });
  return response.data;
};

// Get current user's profile
export const getProfile = async (token) => {
  const response = await axios.get(`${API_URL}/profile`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

// Update profile (name, skills, education, company)
export const updateProfile = async (token, profileData) => {
  const response = await axios.put(`${API_URL}/profile`, profileData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

// Upload resume PDF
export const uploadResume = async (token, file) => {
  const formData = new FormData();
  formData.append("resume", file);

  const response = await axios.post(`${API_URL}/resume`, formData, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};
