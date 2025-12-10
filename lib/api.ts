// lib/api.ts
import axios from "axios";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_ENDPOINT || "http://localhost:3000/api";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add token to requests if available
apiClient.interceptors.request.use((config) => {
  const token = typeof window !== "undefined" ? localStorage.getItem("authToken") : null;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const api = {
  // Students
  students: {
    list: () => apiClient.get("/students"),
    get: (id: string) => apiClient.get(`/students/${id}`),
    create: (data: any) => apiClient.post("/students", data),
    update: (id: string, data: any) => apiClient.put(`/students/${id}`, data),
    delete: (id: string) => apiClient.delete(`/students/${id}`),
  },

  // Staff
  staff: {
    list: () => apiClient.get("/staff"),
    get: (id: string) => apiClient.get(`/staff/${id}`),
    create: (data: any) => apiClient.post("/staff", data),
    update: (id: string, data: any) => apiClient.put(`/staff/${id}`, data),
    delete: (id: string) => apiClient.delete(`/staff/${id}`),
  },

  // Classes
  classes: {
    list: () => apiClient.get("/classes"),
    get: (id: string) => apiClient.get(`/classes/${id}`),
    create: (data: any) => apiClient.post("/classes", data),
    update: (id: string, data: any) => apiClient.put(`/classes/${id}`, data),
    delete: (id: string) => apiClient.delete(`/classes/${id}`),
  },

  // Attendance
  attendance: {
    list: () => apiClient.get("/attendance"),
    get: (id: string) => apiClient.get(`/attendance/${id}`),
    create: (data: any) => apiClient.post("/attendance", data),
    update: (id: string, data: any) => apiClient.put(`/attendance/${id}`, data),
  },

  // Grades
  grades: {
    list: () => apiClient.get("/grades"),
    get: (id: string) => apiClient.get(`/grades/${id}`),
    create: (data: any) => apiClient.post("/grades", data),
    update: (id: string, data: any) => apiClient.put(`/grades/${id}`, data),
  },
};

export default apiClient;
