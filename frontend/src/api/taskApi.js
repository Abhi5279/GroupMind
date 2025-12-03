import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/tasks",
});

export const createTask = (data) => API.post("/ai-assign", data);
export const getMemberTasks = (memberId) => API.get(`/member/${memberId}`);
