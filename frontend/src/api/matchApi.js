import axios from "axios";
import { API_BASE_URL } from "./config";

const API_URL = `${API_BASE_URL}/api/match-score`;

// Get AI match score for a job based on student skills
export const getMatchScore = async (token, studentSkills, jobSkills) => {
  const response = await axios.post(
    API_URL,
    { studentSkills, jobSkills },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data;
};
