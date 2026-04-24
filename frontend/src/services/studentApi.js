import axios from "axios";

const baseURL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json"
  }
});

export const getStudents = async () => {
  const response = await api.get("/students");
  return response.data.data;
};

export const getStudent = async (id) => {
  const response = await api.get(`/students/${id}`);
  return response.data.data;
};

export const createStudent = async (payload) => {
  const response = await api.post("/students", payload);
  return response.data.data;
};

export const updateStudent = async (id, payload) => {
  const response = await api.put(`/students/${id}`, payload);
  return response.data.data;
};

export const deleteStudent = async (id) => {
  const response = await api.delete(`/students/${id}`);
  return response.data;
};
