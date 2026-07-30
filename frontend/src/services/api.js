import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:5000",
  timeout: 10000,
});

export async function predictTraffic(payload) {
  try {
    const response = await api.post("/predict", payload);
    return response.data;
  } catch (error) {
    console.error("Prediction Error:", error);
    return null;
  }
}

export async function getSimulation() {
  try {
    const response = await api.get("/simulation");
    return response.data;
  } catch (error) {
    console.error(error);
    return null;
  }
}

export default api;