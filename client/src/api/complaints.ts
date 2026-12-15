import { apiRequest } from "./apiRequest";
import type { complaint } from "./types";
import { baseUrl } from "../config";
import { complaintStatusE } from "./types";
import type { ComplaintMessage, ComplaintMessagesPayload, NewComplaint } from "@/redux/complaints/types";

const reqLink = `${baseUrl}/complaints`;


//!one

export const changeStatusComplaint = async (newStatus: complaintStatusE, id:number) => {
  const data = await apiRequest<{ status: complaintStatusE, id: number }, { status: complaintStatusE }>({ url: '', method: 'PATCH', body: { status: newStatus }, baseUrl: reqLink ,params:{id}});

  return data;
}

export const createComplaint = async (complaint: NewComplaint) => {
  const data = await apiRequest<complaint, typeof complaint>({ url: '', method: 'POST', body: complaint, baseUrl: reqLink });

  return data;
}

export const getChatClient = async (complaintID: number) => {
  
  const id = String(complaintID)
  const data = await apiRequest<ComplaintMessagesPayload<ComplaintMessage[]>>({ url: 'messages/'+id, method: 'GET', baseUrl: reqLink });

  return data;
}

export const sendMessageClient = async (message:ComplaintMessage) => {

  
  const data = await apiRequest<ComplaintMessage,ComplaintMessage>({ url:'messages', method: 'POST', baseUrl: reqLink ,body:message});

  return data;
}


//!all
export const getComplaints = async () => {
  const data = await apiRequest<complaint[]>({ url: '', method: 'GET', baseUrl: reqLink });

  return data;
}


// { message, complaintID, userID, date, isAdmin }
// router.get('/messages/:complaintID', getMessagesClient);