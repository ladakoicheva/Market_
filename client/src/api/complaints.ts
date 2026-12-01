import { apiRequest } from "./apiRequest";
import type { complaint } from "./types";
import { baseUrl } from "../config";

const reqLink = `${baseUrl}/complaints`;

export const createComplaint = async (complaint: Pick<complaint, "text" | "userID" | "productID">) => {
  const data = await apiRequest<complaint, typeof complaint>({ url: '', method: 'POST', body: complaint, baseUrl: reqLink });

  return data;
}

export const getComplaints = async () => {
  const data = await apiRequest<complaint[]>({ url: '', method: 'GET', baseUrl: reqLink });

  return data;
}