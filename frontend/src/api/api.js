import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000", // replace with your backend URL
});

export default API;
