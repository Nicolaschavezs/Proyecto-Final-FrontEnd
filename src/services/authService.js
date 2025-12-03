import axios from "axios";

const API_URL = "http://localhost:8080/api/v1/autenticacion";

// Registro de usuario
export const registerUser = async (userData) => {
  const response = await axios.post(`${API_URL}/registro`, userData);
  return response.data;
};

// Login de usuario
export const loginUser = async (credentials) => {
    console.log(credentials)
  const response = await axios.post(`${API_URL}/login`, credentials);
  return response.data;
};
