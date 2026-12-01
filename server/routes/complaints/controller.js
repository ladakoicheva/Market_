import { createComplaintDB, getComplaintsDB } from "../../dbSQL/models/complaints.js";
import { sendAllAdminsComplaint } from "../../index.js";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { getSuccessReq } from "../../utils/responseHelpers.js";
import { changeStatusComplaintDB } from "../../dbSQL/models/complaints.js";
import { sendStatusChange } from "../../index.js";


//! one
export const createComplaint = asyncHandler(async (req, res) => {

  const complaint = req.body;

  const result = await createComplaintDB(complaint);

  sendAllAdminsComplaint(result.data);

  return res.status(201).json(getSuccessReq(result.data));
});


export const changeStatusComplaint = asyncHandler(async (req, res) => {
  const id = +req.query.id;
  const { status } = req.body;


  const result = await changeStatusComplaintDB(id, status)

  
  if (result.ok) {
    sendStatusChange({ status, id })
    return res.status(200).json(getSuccessReq({ status, id }));
  }




})


//!all
export const getComplaints = asyncHandler(async (req, res) => {


  const result = await getComplaintsDB();
  return res.status(200).json(getSuccessReq(result.data));
});


