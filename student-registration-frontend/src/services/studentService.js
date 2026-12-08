import axios from "axios";

// Backend API URL
const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:8080"}/api/students`;

// Get all students
export const getAllStudents = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

// Get student by ID
export const getStudentById = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

// Register student
export const createStudent = async (student) => {
  const response = await axios.post(API_URL, student);
  return response.data;
};

// Update student
export const updateStudent = async (id, student) => {
  const response = await axios.put(`${API_URL}/${id}`, student);
  return response.data;
};

// Delete student
export const deleteStudent = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};
