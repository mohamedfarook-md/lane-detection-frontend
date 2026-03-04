// import axios from 'axios';

// const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

// const api = axios.create({ baseURL: BASE_URL });

// export const detectFrame = async (base64Image) => {
//   const res = await api.post('/api/detect', { image: base64Image });
//   return res.data;
// };

// export const getHistory = async () => {
//   const res = await api.get('/api/history');
//   return res.data;
// };

// export const getStats = async () => {
//   const res = await api.get('/api/stats');
//   return res.data;
// };














// import axios from "axios";

// // Vite uses import.meta.env and variables must start with VITE_
// const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

// const api = axios.create({
//   baseURL: BASE_URL,
// });

// export const detectFrame = async (base64Image) => {
//   const res = await api.post("/api/detect", { image: base64Image });
//   return res.data;
// };

// export const getHistory = async () => {
//   const res = await api.get("/api/history");
//   return res.data;
// };

// export const getStats = async () => {
//   const res = await api.get("/api/stats");
//   return res.data;
// };




















import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000",
});

// ==========================
// GET STATS
// ==========================
export const getStats = async () => {
  try {
    const res = await API.get("/api/stats");
    return res.data;
  } catch (err) {
    console.error("Stats error:", err);
    return {};
  }
};

// ==========================
// GET LATEST DETECTION
// ==========================
export const getLatestDetection = async () => {
  try {
    const res = await API.get("/api/latest");
    return res.data;
  } catch (err) {
    console.error("Latest detection error:", err);
    return {};
  }
};

// ==========================
// GET HISTORY
// ==========================
export const getHistory = async () => {
  try {
    const res = await API.get("/api/history");
    return res.data;
  } catch (err) {
    console.error("History error:", err);
    return [];
  }
};