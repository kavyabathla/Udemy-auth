import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/auth",
  headers: {
    "Content-Type": "application/json",
  },
});

export const loginAPI = (email, password) =>
  API.post("/login", { email, password });

export const signupAPI = (name, email, password) =>
  API.post("/signup", { name, email, password });

export const forgotPasswordAPI = (email) =>
  API.post("/forgot-password", { email });

export default API;
