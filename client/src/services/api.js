import axios from "axios";

const API_URL = "http://localhost:3000/api";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// User API functions
export const userAPI = {
  // Get all users
  getAllUsers: () => api.get("/users"),

  // Get user by ID
  getUserById: (id) => api.get(`/users/${id}`),

  // Create new user
  createUser: (userData) => api.post("/users", userData),

  // Update user
  updateUser: (id, userData) => api.put(`/users/${id}`, userData),

  // Delete user
  deleteUser: (id) => api.delete(`/users/${id}`),
};

export default api;
