
import axios from "axios";
const API = axios.create({
  baseURL: "http://localhost:3002"
});
export const signupUser=(data)=>API.post("/signup",data);
export const loginUser=(data)=>API.post("/login",data);