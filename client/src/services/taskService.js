import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL + "/tasks";

// Add token to headers for authenticated requests
const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

// ✅ Get all tasks
export const getTasks = async () => {
  const res = await axios.get(API_URL, getAuthHeaders());
  return res.data;
};

// ✅ Create a new task
export const createTask = async (taskData) => {
  const res = await axios.post(API_URL, taskData, getAuthHeaders());
  return res.data;
};

// ✅ Update a task
export const updateTask = async (taskId, taskData) => {
  const res = await axios.put(`${API_URL}/${taskId}`, taskData, getAuthHeaders());
  return res.data;
};

// ✅ Delete a task (admin only)
export const deleteTask = async (taskId) => {
  const res = await axios.delete(`${API_URL}/${taskId}`, getAuthHeaders());
  return res.data;
};
