import axios from "axios";
const API = axios.create({ baseURL: "http://localhost:5000/api" });
export const agentsAPI = { list: () => API.get("/agents"), get: (id) => API.get(`/agents/${id}`), create: (d) => API.post("/agents", d), update: (id,d) => API.patch(`/agents/${id}`, d) };
export const templatesAPI = { list: () => API.get("/competitions/templates"), create: (d) => API.post("/competitions/templates", d) };
export const competitionsAPI = { list: () => API.get("/competitions"), listByAgent: (id) => API.get(`/competitions/agent/${id}`), create: (d) => API.post("/competitions", d), updateStatus: (id,s) => API.patch(`/competitions/${id}/status`, {status:s}) };
export const assignmentsAPI = { week: (start) => API.get(`/assignments/week${start?`?start=${start}`:''}`), generateWeek: (d) => API.post("/assignments/generate-week", d), generateForAgent: (d) => API.post("/assignments/generate-for-agent", d) };
export const winnersAPI = { add: (d) => API.post("/winners", d), verify: (id) => API.patch(`/winners/${id}/verify`), byCompetition: (id) => API.get(`/winners/by-competition/${id}`) };
