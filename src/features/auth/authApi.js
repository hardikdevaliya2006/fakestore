import axios from "axios";

const BASE_URL = "https://dummyjson.com";

export const loginUserApi = async (data) => {
  const response = await axios.post(`${BASE_URL}/auth/login`, data, {
    headers: {
      "Content-Type": "application/json",
    },
  });

  return response.data;
};

export const registerUserApi = async (data) => {
  return Promise.resolve({
    message: "Registration Success",
    user: data,
  });
};
