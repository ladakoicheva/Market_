import { apiRequest } from "./apiRequest";
import type { complaint } from "./types";
import { baseUrl } from "../config";
import { complaintStatusE } from "./types";
import type {
  ComplaintMessage, NewComplaint
} from "@/redux/complaints/types";
import type { UserRole } from "@/redux/user/types";

const reqLink = `${baseUrl}/complaints`;


//!one

export const changeStatusComplaint = async (newStatus: complaintStatusE, id: number) => {
  const data = await apiRequest<{ status: complaintStatusE, id: number }, { status: complaintStatusE }>({ url: '', method: 'PATCH', body: { status: newStatus }, baseUrl: reqLink, params: { id } });

  return data;
}

export const createComplaint = async (complaint: NewComplaint) => {
  const data = await apiRequest<complaint, typeof complaint>({ url: '', method: 'POST', body: complaint, baseUrl: reqLink });

  return data;
}

export const getChatClient = async ({ complaintID, type }: { complaintID: number, type: UserRole }) => {

  const id = String(complaintID)
  const data = await apiRequest<ComplaintMessage[]>({ url: 'messages/' + id, method: 'GET', baseUrl: reqLink, params: { type } });

  return data;
}

export const sendMessageClient = async (message: ComplaintMessage, type: UserRole) => {


  const data = await apiRequest<ComplaintMessage, ComplaintMessage>({ url: 'messages', method: 'POST', baseUrl: reqLink, body: message, params: { type } });

  return data;
}


//!all
export const getComplaints = async () => {
  const data = await apiRequest<complaint[]>({ url: '', method: 'GET', baseUrl: reqLink });

  return data;
}


// { message, complaintID, userID, date, isAdmin }
// router.get('/messages/:complaintID', getMessagesClient);