import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL + "/auth";

export const signupUser = async (data) => {
  const res = await axios.post(`${API_URL}/signup`, data);
  return res.data;
};

export const signin = async (data) => {
  const res = await axios.post(`${API_URL}/signin`, data);
  return res.data;
};
