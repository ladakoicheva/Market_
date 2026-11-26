import { apiRequest } from "./apiRequest";
import type { complaint } from "./apiTypes";

const baseUrl = import.meta.env.VITE_API_URL;
const reqLink = `${baseUrl}/complaints`;

export const createComplaint = async (complaint:complaint) => {
  const data = await apiRequest<complaint, complaint>({ url: '', method: 'POST', body: complaint ,baseUrl:reqLink});
      
  return data;
}

export const getComplaints  = async () => {
  const data = await apiRequest<complaint[]>({ url: '', method: 'GET', baseUrl: reqLink });
     
  return data;
}