import axios from "axios";

const API_BASE_URL = "http://localhost:5174";

export const uploadVideo = async (data) =>
  axios.post(`${API_BASE_URL}/predict`, data);
export const fetchHistory = async (userId) =>
  axios.get(`${API_BASE_URL}/history/${userId}`);
