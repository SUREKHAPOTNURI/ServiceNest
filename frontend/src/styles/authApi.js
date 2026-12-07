import { postData } from "./Api";

// LOGIN
export const loginUser = (data) => {
  return postData("/login", data);
};

// REGISTER
export const registerUser = (data) => {
  return postData("/register", data);
};