import { createComplaintDB, getComplaintsDB } from "../../dbSQL/models/complaints.js";
import { sendAdminsMessage, sendAllAdminsComplaint, sendClientMessage } from "../../index.js";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { getSuccessReq } from "../../utils/responseHelpers.js";
import { changeStatusComplaintDB } from "../../dbSQL/models/complaints.js";
import { sendStatusChange } from "../../index.js";
import {
  createMessageClientDB,
  getChatClientDB,
} from "../../dbSQL/models/messages.js";



//! one
export const createComplaint = asyncHandler(async (req, res) => {

  const complaint = req.body;

  const result = await createComplaintDB(complaint);
  // ()createMessageClientDB(data);
  sendAllAdminsComplaint(result.data);

  return res.status(201).json(getSuccessReq(result.data));
});


export const changeStatusComplaint = asyncHandler(async (req, res) => {
  const id = +req.query.id;
  const { status } = req.body;


  const result = await changeStatusComplaintDB(id, status)

  
  if (result.ok) {
    sendStatusChange({ status, complaintID:id })
    return res.status(200).json(getSuccessReq({ status, id }));
  }




})

export const createMessageClient = asyncHandler(async (req, res) => {
  const data = req.body;
  const result = await createMessageClientDB(data);
  const message = result.data;
  //socket 
  const d = { message, type: 'client',complaintID:data.complaintID}
  sendClientMessage(d)
  sendAdminsMessage(d)

  return res.status(201).json(getSuccessReq(message));
});

//!all
export const getComplaints = asyncHandler(async (req, res) => {


  const result = await getComplaintsDB();
  return res.status(200).json(getSuccessReq(result.data));
});


export const getMessagesClient = asyncHandler(async (req, res) => {
  const complaintID = +req.params.complaintID;
  const type = req.query.type;

 
  const result = await getChatClientDB(complaintID,type);
  const message = result.data;


  return res.status(200).json(getSuccessReq(message));
});





// {
//   message: "Спасибо, буду ждать решения",
//     complaintID: 1,
//       userID: 1,
//         date: Date.now(),
//           isAdmin: false
// },