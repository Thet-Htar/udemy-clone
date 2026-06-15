import axios from "axios";
import type { AuthDto } from "../dto/AuthDto";

const AUTH_URL = "http://localhost:8080/api/auth";

export const registerApiCall = (auth: AuthDto) =>
  axios.post(`${AUTH_URL}/register`, auth);

export const loginApiCall = (auth: AuthDto) =>
  axios.post(`${AUTH_URL}/login`, auth);

/*
using the local storage will store the token even if we are closing the tab
but session storage doesn't store the token,it clears the token when we close the tab
*/
export const setToken = (token: string, rememberMe: boolean) => {
  const storage = rememberMe ? localStorage : sessionStorage;

  storage.setItem("token", token);

  console.log("Stored in:", rememberMe ? "localStorage" : "sessionStorage");
};

export const getToken = (): string | null => {
  const token =
    localStorage.getItem("token") || sessionStorage.getItem("token");

  return token;
};
export const setLoggedInUsername = (username: string) =>
  sessionStorage.setItem("LoggedInuserName", username);

export const getLoggedInUsername = () =>
  sessionStorage.getItem("LoggedInuserName");

export const setRoleName = (roleName: string, rememberMe: boolean) => {
  const storage = rememberMe ? localStorage : sessionStorage;
  storage.setItem("RoleName", roleName);
};

export const getRoleName = () => {
  return localStorage.getItem("RoleName") || sessionStorage.getItem("RoleName");
};

export const isStudent = () => getRoleName() === "ROLE_STUDENT";

export const isLoggedIn = () => {
  //getLoggedInUsername() !== null;
  const check = getToken() !== null; //if we put this,we can go to corresponding dashboard if we are login
  console.log("Is logged in " + check);
  return check;
};
export const isLoggedOut = () => {
  localStorage.clear();
  sessionStorage.clear();
};
