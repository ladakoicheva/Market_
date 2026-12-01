import { apiRequest } from "./apiRequest";
import type { complaint } from "./types";
import { baseUrl } from "../config";
import { complaintStatusE } from "./types";

const reqLink = `${baseUrl}/complaints`;


//!one

export const changeStatusComplaint = async (newStatus: complaintStatusE, id:number) => {
  const data = await apiRequest<{ status: complaintStatusE, id: number }, { status: complaintStatusE }>({ url: '', method: 'PATCH', body: { status: newStatus }, baseUrl: reqLink ,params:{id}});

  return data;
}

export const createComplaint = async (complaint: Pick<complaint, "text" | "userID" | "productID">) => {
  const data = await apiRequest<complaint, typeof complaint>({ url: '', method: 'POST', body: complaint, baseUrl: reqLink });

  return data;
}


//!all
export const getComplaints = async () => {
  const data = await apiRequest<complaint[]>({ url: '', method: 'GET', baseUrl: reqLink });

  return data;
}

